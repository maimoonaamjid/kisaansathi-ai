import React, { useEffect, useRef, useState } from "react";
import {
  Maximize2,
  MessageSquareText,
  Mic,
  MicOff,
  Minimize2,
  Send,
  Sparkles,
  Trash2,
  WifiOff,
  X,
} from "lucide-react";
import { FollowUpChatMessage, Language, ProvinceId } from "../types";
import { TRANSLATIONS } from "../data/i18n";
import { getProvinceLabel, getProvinceShortLabel } from "../data/agroData";

const CHAT_STORAGE_KEY = "kisaansathi_chatbot_v1";

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function loadSavedChat(): FollowUpChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (m): m is FollowUpChatMessage =>
          Boolean(m) &&
          typeof m.id === "string" &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.text === "string"
      );
    }
  } catch {
    // ignore corrupted storage
  }
  return [];
}

interface AgronomistChatbotProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  language: Language;
  activeProvince: ProvinceId;
  isOnline: boolean;
  onNotify: (type: "success" | "error" | "info", title: string, description?: string) => void;
}

export function AgronomistChatbot({
  isOpen,
  onOpenChange,
  language,
  activeProvince,
  isOnline,
  onNotify,
}: AgronomistChatbotProps) {
  const t = TRANSLATIONS[language];
  const [messages, setMessages] = useState<FollowUpChatMessage[]>(loadSavedChat);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isFullView, setIsFullView] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  // Persist conversation in localStorage across tab switches and refreshes
  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // ignore quota overflow
    }
  }, [messages]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!isOpen || !scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isThinking, isOpen, isFullView]);

  // Focus composer smoothly on open & allow Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onOpenChange]);

  // Stop voice recognition cleanly on unmount or drawer close
  useEffect(() => {
    if (!isOpen && isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
    }
  }, [isOpen, isListening]);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  const handleToggleVoice = () => {
    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
      return;
    }

    const SpeechCtor = getSpeechRecognitionCtor();
    if (!SpeechCtor) {
      onNotify("info", t.toasts.voiceUnsupportedTitle, t.toasts.voiceUnsupportedDesc);
      return;
    }

    try {
      const recognition = new SpeechCtor();
      recognition.lang = language === "en" ? "en-PK" : "ur-PK";
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        let finalTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        const cleaned = finalTranscript.trim();
        if (cleaned) {
          setInput((prev) => (prev.trim() ? `${prev.trim()} ${cleaned}` : cleaned));
          inputRef.current?.focus();
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error !== "aborted" && event.error !== "no-speech") {
          onNotify("error", t.toasts.voiceErrorTitle, t.toasts.voiceErrorDesc);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      onNotify("error", t.toasts.voiceErrorTitle, t.toasts.voiceErrorDesc);
    }
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isThinking || !isOnline) return;

    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
    }

    setErrorText(null);
    const userMsg: FollowUpChatMessage = {
      id: `chat-u-${Date.now()}`,
      role: "user",
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    const historySnapshot = messages.slice(-10).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          language,
          province: getProvinceLabel(activeProvince, "en"),
          history: historySnapshot,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.reply) {
        throw new Error(payload.error || "Unable to reach KisaanSathi AI right now.");
      }

      const assistantMsg: FollowUpChatMessage = {
        id: `chat-a-${Date.now()}`,
        role: "assistant",
        text: String(payload.reply).trim(),
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Could not get an answer right now.";
      setErrorText(msg);
    } finally {
      setIsThinking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClearChat = () => {
    setMessages([]);
    setErrorText(null);
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      // ignore
    }
    onNotify("info", t.toasts.chatClearedTitle);
  };

  const formatTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(language === "ur" ? "ur-PK" : "en-PK", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return "";
    }
  };

  return (
    <>
      {/* Floating Action Button (FAB) in bottom-right corner with breathing glow */}
      {!isOpen && (
        <div className="no-print fixed bottom-20 end-4 z-30 lg:bottom-6 lg:end-6">
          <div className="relative">
            {/* Gentle Breathing Halo */}
            <span
              aria-hidden="true"
              className="animate-fab-breathe pointer-events-none absolute -inset-1.5 rounded-full bg-[#14532D] blur-md dark:bg-[#22C55E]"
            />
            <button
              type="button"
              onClick={() => onOpenChange(true)}
              aria-label={t.chatbot.title}
              className="btn-antigravity relative inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-br from-[#14532D] to-[#1A6337] px-4 py-3 text-xs font-semibold text-white shadow-[0_14px_30px_-8px_rgba(20,83,45,0.65)] hover:from-[#114525] hover:to-[#165830] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:border-[#4ADE80]/30 dark:from-[#22C55E] dark:to-[#16A34A] dark:text-[#07140C] dark:shadow-[0_14px_32px_-8px_rgba(34,197,94,0.55)] dark:focus-visible:outline-[#22C55E] sm:px-5 sm:py-3.5 sm:text-sm"
            >
              <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{t.chatbot.fabLabel}</span>
              {messages.length > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 font-mono text-[10px] font-bold tabular-nums dark:bg-[#07140C]/20">
                  {messages.length}
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Translucent Glass Chat Drawer / Full View Overlay */}
      {isOpen && (
        <div
          className={`no-print fixed inset-0 z-40 flex ${
            isFullView
              ? "items-center justify-center bg-slate-950/45 p-3 backdrop-blur-sm sm:p-6 dark:bg-black/65"
              : "pointer-events-none items-end justify-end p-3 pb-20 sm:p-6 lg:pb-6"
          }`}
          onClick={() => {
            if (isFullView) onOpenChange(false);
          }}
        >
          <section
            role="dialog"
            aria-label={t.chatbot.title}
            aria-modal={isFullView}
            onClick={(e) => e.stopPropagation()}
            className={`glass-surface animate-chat-drawer pointer-events-auto flex flex-col overflow-hidden rounded-2xl shadow-2xl ${
              isFullView
                ? "h-[88vh] max-h-[820px] w-full max-w-4xl"
                : "h-[560px] max-h-[calc(100vh-7.5rem)] w-full max-w-[420px]"
            }`}
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-200/75 bg-white/60 px-4 py-3.5 backdrop-blur-md dark:border-[#23332C] dark:bg-[#0B1210]/65">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="animate-float-idle flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#14532D] to-[#1E6B3C] text-white shadow-sm dark:from-[#22C55E] dark:to-[#15803D] dark:text-[#07140C]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-[#1E293B] dark:text-slate-100">
                    {t.chatbot.title}
                  </h2>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {getProvinceShortLabel(activeProvince, language)} · {t.chatbot.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearChat}
                    title={t.chatbot.clearChat}
                    aria-label={t.chatbot.clearChat}
                    className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-slate-500 transition-colors hover:bg-red-50 hover:text-[#DC2626] dark:text-slate-400 dark:hover:bg-red-950/40 dark:hover:text-[#F87171]"
                  >
                    <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">{t.chatbot.clearChat}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsFullView((prev) => !prev)}
                  title={isFullView ? t.chatbot.compactView : t.chatbot.fullView}
                  aria-label={isFullView ? t.chatbot.compactView : t.chatbot.fullView}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#1E293B] dark:text-slate-400 dark:hover:bg-[#1A2923] dark:hover:text-slate-100"
                >
                  {isFullView ? (
                    <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  title={t.chatbot.closeChat}
                  aria-label={t.chatbot.closeChat}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#1E293B] dark:text-slate-400 dark:hover:bg-[#1A2923] dark:hover:text-slate-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Offline Warning Strip */}
            {!isOnline && (
              <div className="flex items-center gap-2 border-b border-[#D97706]/25 bg-[#D97706]/10 px-4 py-2 text-xs text-[#92400E] dark:border-[#F59E0B]/30 dark:bg-[#F59E0B]/12 dark:text-[#FCD34D]">
                <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.chatbot.offlineNotice}</span>
              </div>
            )}

            {/* Message Feed */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.length === 0 ? (
                <div className="animate-rise-in flex flex-col justify-between space-y-5 py-2">
                  <div className="rounded-xl border border-slate-200/70 bg-white/75 p-4 dark:border-[#23332C] dark:bg-[#0B1210]/65">
                    <p className="text-sm font-semibold text-[#14532D] dark:text-[#4ADE80]">
                      {t.chatbot.welcomeTitle}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {t.chatbot.welcomeDesc}
                    </p>
                  </div>

                  {/* 4 One-Click Quick-Starter Prompt Chips */}
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {t.chatbot.quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        disabled={isThinking || !isOnline}
                        onClick={() => void sendMessage(prompt)}
                        className="btn-antigravity flex items-start gap-2 rounded-xl border border-[#14532D]/18 bg-white/85 px-3.5 py-2.5 text-start text-xs font-medium text-[#1E293B] shadow-2xs hover:border-[#14532D]/40 hover:bg-white hover:text-[#14532D] disabled:cursor-not-allowed disabled:opacity-55 dark:border-[#22C55E]/22 dark:bg-[#131E1A]/85 dark:text-slate-200 dark:hover:border-[#22C55E]/45 dark:hover:text-[#4ADE80]"
                      >
                        <Sparkles
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#14532D] dark:text-[#22C55E]"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{prompt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => {
                    const isUser = msg.role === "user";
                    return (
                      <div
                        key={msg.id}
                        className={`animate-rise-in flex flex-col ${
                          isUser ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap shadow-2xs sm:text-[13px] ${
                            isUser
                              ? "rounded-ee-md bg-[#14532D] text-white dark:bg-[#22C55E] dark:text-[#07140C]"
                              : "rounded-es-md border border-slate-200/80 bg-white/90 text-[#1E293B] dark:border-[#23332C] dark:bg-[#0B1210]/85 dark:text-slate-100"
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="mt-1 px-1 font-mono text-[10px] text-slate-400 tabular-nums dark:text-slate-500">
                          {formatTime(msg.createdAt)}
                        </span>
                      </div>
                    );
                  })}
                </>
              )}

              {/* Animated Typing Indicator ("Thinking...") */}
              {isThinking && (
                <div className="animate-rise-in flex justify-start">
                  <div className="inline-flex items-center gap-2.5 rounded-2xl rounded-es-md border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-xs text-slate-600 shadow-2xs dark:border-[#23332C] dark:bg-[#0B1210]/85 dark:text-slate-300">
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span
                        className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-[#14532D] dark:bg-[#22C55E]"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-[#14532D] dark:bg-[#22C55E]"
                        style={{ animationDelay: "180ms" }}
                      />
                      <span
                        className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-[#14532D] dark:bg-[#22C55E]"
                        style={{ animationDelay: "360ms" }}
                      />
                    </span>
                    <span className="font-medium">{t.chatbot.thinking}</span>
                  </div>
                </div>
              )}

              {errorText && (
                <div className="rounded-xl border border-[#DC2626]/25 bg-[#DC2626]/8 px-3.5 py-2.5 text-xs font-medium text-[#DC2626] dark:border-[#EF4444]/30 dark:bg-[#EF4444]/12 dark:text-[#FCA5A5]">
                  {errorText}
                </div>
              )}
            </div>

            {/* Compact Quick Chips Row when conversation is active */}
            {messages.length > 0 && !isThinking && (
              <div className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-200/60 bg-white/40 px-3.5 py-2 dark:border-[#23332C] dark:bg-[#0B1210]/40">
                {t.chatbot.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={!isOnline}
                    onClick={() => void sendMessage(prompt)}
                    className="shrink-0 rounded-lg border border-slate-200/80 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:border-[#14532D]/35 hover:text-[#14532D] disabled:opacity-50 dark:border-[#23332C] dark:bg-[#131E1A]/80 dark:text-slate-300 dark:hover:border-[#22C55E]/40 dark:hover:text-[#4ADE80]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Chat Input Composer with Voice Input Mic */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-200/75 bg-white/75 p-3 backdrop-blur-md dark:border-[#23332C] dark:bg-[#0B1210]/80"
            >
              <button
                type="button"
                onClick={handleToggleVoice}
                disabled={isThinking || !isOnline}
                title={isListening ? t.doctor.voiceStop : t.doctor.voiceStart}
                aria-label={isListening ? t.doctor.voiceStop : t.doctor.voiceStart}
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:outline-[#22C55E] ${
                  isListening
                    ? "border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626] dark:border-[#EF4444]/40 dark:bg-[#EF4444]/15 dark:text-[#FCA5A5]"
                    : "border-slate-200 bg-[#F4F7F4] text-[#14532D] hover:bg-[#14532D]/10 dark:border-[#23332C] dark:bg-[#131E1A] dark:text-[#22C55E] dark:hover:bg-[#22C55E]/15"
                }`}
              >
                {isListening ? (
                  <MicOff className="h-4 w-4 animate-pulse" aria-hidden="true" />
                ) : (
                  <Mic className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isThinking || !isOnline}
                maxLength={1000}
                placeholder={isListening ? t.doctor.voiceListening : t.chatbot.placeholder}
                className="min-w-0 flex-1 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-xs text-[#1E293B] placeholder:text-slate-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#23332C] dark:bg-[#131E1A] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E]/20"
              />

              <button
                type="submit"
                disabled={isThinking || !isOnline || !input.trim()}
                aria-label={t.chatbot.send}
                className="btn-antigravity inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#14532D] px-3.5 text-xs font-semibold text-white shadow-xs hover:bg-[#114525] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:bg-[#22C55E] dark:text-[#07140C] dark:hover:bg-[#16A34A] dark:focus-visible:outline-[#22C55E]"
              >
                <Send className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                <span className="hidden sm:inline">{t.chatbot.send}</span>
              </button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
