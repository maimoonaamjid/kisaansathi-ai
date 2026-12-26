import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Loader2,
  MessageSquareText,
  Send,
  Sparkles,
  WifiOff,
} from "lucide-react";
import {
  CropId,
  DiagnosisResult,
  FollowUpChatMessage,
  GrowthStageId,
  Language,
  ProvinceId,
} from "../types";
import { TRANSLATIONS } from "../data/i18n";
import { getCropLabel, getProvinceLabel, getStageLabel } from "../data/agroData";

interface FollowUpChatDrawerProps {
  diagnosis: DiagnosisResult;
  language: Language;
  province: ProvinceId;
  district: string;
  crop: CropId;
  growthStage: GrowthStageId;
  scanKey: string;
  isOnline: boolean;
}

export function FollowUpChatDrawer({
  diagnosis,
  language,
  province,
  district,
  crop,
  growthStage,
  scanKey,
  isOnline,
}: FollowUpChatDrawerProps) {
  const t = TRANSLATIONS[language];
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<FollowUpChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Reset conversation whenever the underlying scan report changes
  useEffect(() => {
    setMessages([]);
    setInput("");
    setErrorText(null);
    setIsSending(false);
  }, [scanKey]);

  // Smoothly scroll to the latest message inside the drawer
  useEffect(() => {
    if (!isOpen || !scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isSending, isOpen]);

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isSending || !isOnline) return;

    setIsOpen(true);
    setErrorText(null);

    const userMsg: FollowUpChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsSending(true);

    try {
      const response = await fetch("/api/followup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmed,
          language,
          history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          context: {
            crop: getCropLabel(crop, "en"),
            province: getProvinceLabel(province, "en"),
            district: district.trim() || undefined,
            growthStage: getStageLabel(growthStage, "en"),
            diseaseName: diagnosis.diseaseName,
            scientificName: diagnosis.scientificName,
            severity: diagnosis.severity,
            executiveSummary: diagnosis.executiveSummary,
            organicSteps: diagnosis.organicSteps.slice(0, 3),
            chemicalSummary: diagnosis.chemicalControl.recommendationSummary,
          },
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.reply) {
        throw new Error(payload.error || "Unable to get a follow-up answer right now.");
      }

      const aiMsg: FollowUpChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: String(payload.reply).trim(),
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Could not reach AI agronomist right now.";
      setErrorText(msg);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const quickChips = [t.doctor.followUpChip1, t.doctor.followUpChip2];

  return (
    <div className="no-print overflow-hidden rounded-xl border border-slate-200/80 bg-[#F4F7F4]/70 transition-colors dark:border-[#23332C] dark:bg-[#0B1210]/65">
      {/* Collapsible Drawer Header */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-start transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14532D] dark:hover:bg-[#131E1A]/75 dark:focus-visible:outline-[#22C55E]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14532D]/10 text-[#14532D] dark:bg-[#22C55E]/15 dark:text-[#22C55E]">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#1E293B] dark:text-slate-100">
                {t.doctor.followUpTitle}
              </span>
              {messages.length > 0 && (
                <span className="rounded-md bg-[#14532D]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#14532D] tabular-nums dark:bg-[#22C55E]/15 dark:text-[#4ADE80]">
                  {messages.length}
                </span>
              )}
            </div>
            <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
              {t.doctor.followUpSubtitle}
            </p>
          </div>
        </div>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:text-slate-400 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Expandable Drawer Body */}
      {isOpen && (
        <div className="animate-rise-in space-y-3 border-t border-slate-200/70 px-4 py-4 dark:border-[#23332C]">
          {/* Quick-Tap Suggestion Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={isSending || !isOnline}
                onClick={() => void sendQuestion(chip)}
                className="btn-antigravity inline-flex items-center gap-1.5 rounded-lg border border-[#14532D]/20 bg-white/90 px-3 py-1.5 text-xs font-medium text-[#14532D] hover:border-[#14532D]/40 hover:bg-white disabled:cursor-not-allowed disabled:opacity-55 dark:border-[#22C55E]/25 dark:bg-[#131E1A]/90 dark:text-[#4ADE80] dark:hover:border-[#22C55E]/45 dark:hover:bg-[#131E1A]"
              >
                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{chip}</span>
              </button>
            ))}
          </div>

          {/* Offline Guard Banner */}
          {!isOnline && (
            <div className="flex items-center gap-2 rounded-lg border border-[#D97706]/30 bg-[#D97706]/10 px-3 py-2 text-xs text-[#92400E] dark:border-[#F59E0B]/35 dark:bg-[#F59E0B]/12 dark:text-[#FCD34D]">
              <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.doctor.followUpOfflineNote}</span>
            </div>
          )}

          {/* Conversation Thread */}
          <div
            ref={scrollRef}
            className="max-h-64 space-y-2.5 overflow-y-auto rounded-lg border border-slate-200/60 bg-white/75 p-3 dark:border-[#23332C] dark:bg-[#131E1A]/70"
          >
            {messages.length === 0 && !isSending ? (
              <p className="py-3 text-center text-xs text-slate-500 dark:text-slate-400">
                {t.doctor.followUpEmptyHint}
              </p>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? "bg-[#14532D] text-white dark:bg-[#22C55E] dark:text-[#07140C]"
                          : "border border-slate-200/80 bg-[#F4F7F4]/90 text-[#1E293B] dark:border-[#23332C] dark:bg-[#0B1210]/90 dark:text-slate-100"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })
            )}

            {isSending && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-[#F4F7F4]/90 px-3.5 py-2 text-xs text-slate-600 dark:border-[#23332C] dark:bg-[#0B1210]/90 dark:text-slate-300">
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin text-[#14532D] dark:text-[#22C55E]"
                    aria-hidden="true"
                  />
                  <span>{t.doctor.followUpThinking}</span>
                </div>
              </div>
            )}
          </div>

          {errorText && (
            <p className="text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
              {errorText}
            </p>
          )}

          {/* Question Input Form */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSending || !isOnline}
              maxLength={800}
              placeholder={t.doctor.followUpPlaceholder}
              className="min-w-0 flex-1 rounded-lg border border-slate-200/90 bg-white px-3 py-2 text-xs text-[#1E293B] placeholder:text-slate-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#23332C] dark:bg-[#131E1A] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E]/20"
            />
            <button
              type="submit"
              disabled={isSending || !isOnline || !input.trim()}
              className="btn-antigravity inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#114525] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:bg-[#22C55E] dark:text-[#07140C] dark:hover:bg-[#16A34A] dark:focus-visible:outline-[#22C55E]"
            >
              <Send className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
              <span>{t.doctor.followUpSend}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
