import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ImagePlus,
  Loader2,
  Mic,
  MicOff,
  RefreshCw,
  ScanSearch,
  Trash2,
} from "lucide-react";
import {
  CropId,
  DemoCase,
  DiagnosisResult,
  GrowthStageId,
  Language,
  ProvinceId,
  ScanRecord,
} from "../types";
import { TRANSLATIONS } from "../data/i18n";
import {
  CROPS,
  DEMO_CASES,
  GROWTH_STAGES,
  PROVINCES,
} from "../data/agroData";
import { DiagnosticReportCard } from "./DiagnosticReportCard";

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

interface CropDoctorViewProps {
  language: Language;
  initialProvince: ProvinceId;
  initialCrop: CropId;
  resetSignal: number;
  onProvinceChange: (province: ProvinceId) => void;
  onSaveRecord: (record: ScanRecord) => void;
  onNotify: (type: "success" | "error" | "info", title: string, description?: string) => void;
  isOnline: boolean;
}

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB
const ACCEPTED_MIMES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function compressImageToBase64(
  sourceUrl: string,
  fallbackMime: string
): Promise<{ base64: string; mimeType: string; dataUrl: string }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const maxDim = 1280;
      let width = img.naturalWidth || 800;
      let height = img.naturalHeight || 600;
      if (width > maxDim || height > maxDim) {
        const scale = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas unavailable"));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const mimeType = fallbackMime === "image/png" ? "image/png" : "image/jpeg";
      const dataUrl = canvas.toDataURL(mimeType, 0.85);
      const base64 = dataUrl.split(",")[1] || "";
      resolve({ base64, mimeType, dataUrl });
    };
    img.onerror = () => reject(new Error("Failed to read crop image"));
    img.src = sourceUrl;
  });
}

export function CropDoctorView({
  language,
  initialProvince,
  initialCrop,
  resetSignal,
  onProvinceChange,
  onSaveRecord,
  onNotify,
  isOnline,
}: CropDoctorViewProps) {
  const t = TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const [province, setProvince] = useState<ProvinceId>(initialProvince);
  const [district, setDistrict] = useState<string>("");
  const [crop, setCrop] = useState<CropId>(initialCrop);
  const [growthStage, setGrowthStage] = useState<GrowthStageId>("Vegetative");
  const [symptoms, setSymptoms] = useState<string>("");
  const [isListening, setIsListening] = useState(false);

  const [imagePreview, setImagePreview] = useState<string>("");
  const [imageMimeType, setImageMimeType] = useState<string>("image/jpeg");
  const [imageFileName, setImageFileName] = useState<string>("");
  const [imageFileSize, setImageFileSize] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [savedCurrentResult, setSavedCurrentResult] = useState(false);
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const [diagnosedAt, setDiagnosedAt] = useState<string>("");

  // Sync external prefill / New Scan reset signal
  useEffect(() => {
    setProvince(initialProvince);
    setCrop(initialCrop);
  }, [initialProvince, initialCrop]);

  useEffect(() => {
    if (resetSignal > 0) {
      setDistrict("");
      setGrowthStage("Vegetative");
      setSymptoms("");
      setImagePreview("");
      setImageFileName("");
      setImageFileSize("");
      setDiagnosis(null);
      setSavedCurrentResult(false);
      setActiveDemoId(null);
    }
  }, [resetSignal]);

  // Clean up speech recognition on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  // Multi-step progress ticker during active Gemini request
  useEffect(() => {
    if (!isAnalyzing) {
      setLoadingStep(0);
      return;
    }
    setLoadingStep(1);
    const timer1 = window.setTimeout(() => setLoadingStep(2), 1400);
    const timer2 = window.setTimeout(() => setLoadingStep(3), 3000);
    return () => {
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
    };
  }, [isAnalyzing]);

  const currentProvinceObj = PROVINCES.find((p) => p.id === province) ?? PROVINCES[0];

  const handleProvinceSelect = (next: ProvinceId) => {
    setProvince(next);
    onProvinceChange(next);
  };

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
          setSymptoms((prev) => (prev.trim() ? `${prev.trim()} ${cleaned}` : cleaned));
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

  const processFile = (file: File) => {
    if (!ACCEPTED_MIMES.includes(file.type.toLowerCase())) {
      onNotify("error", t.toasts.invalidFileTitle, t.toasts.invalidFileDesc);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      onNotify("error", t.toasts.fileTooLargeTitle, t.toasts.fileTooLargeDesc);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
        setImageMimeType(file.type || "image/jpeg");
        setImageFileName(file.name);
        setImageFileSize(formatBytes(file.size));
        setActiveDemoId(null);
        setSavedCurrentResult(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleRemoveImage = () => {
    setImagePreview("");
    setImageFileName("");
    setImageFileSize("");
    setActiveDemoId(null);
  };

  const handleLoadDemo = (demo: DemoCase) => {
    setProvince(demo.province);
    onProvinceChange(demo.province);
    setDistrict(demo.district);
    setCrop(demo.crop);
    setGrowthStage(demo.growthStage);
    setSymptoms(demo.symptoms[language]);
    setImagePreview(demo.imageUrl);
    setImageMimeType("image/jpeg");
    setImageFileName(demo.imageFileName);
    setImageFileSize(demo.imageFileSize);
    setActiveDemoId(demo.id);
    setDiagnosis(null);
    setSavedCurrentResult(false);
    onNotify("info", t.toasts.demoLoadedTitle, t.toasts.demoLoadedDesc);
  };

  const handleRunDiagnostic = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!imagePreview && !symptoms.trim()) {
      onNotify("error", t.toasts.missingInputTitle, t.toasts.missingInputDesc);
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
    }

    setIsAnalyzing(true);
    setSavedCurrentResult(false);

    try {
      let imageBase64 = "";
      let mimeType = imageMimeType;

      if (imagePreview) {
        const compressed = await compressImageToBase64(imagePreview, imageMimeType);
        imageBase64 = compressed.base64;
        mimeType = compressed.mimeType;
      }

      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          province: currentProvinceObj.label.en,
          district: district.trim(),
          crop,
          growthStage,
          symptoms: symptoms.trim(),
          language,
          imageBase64: imageBase64 || undefined,
          imageMimeType: mimeType,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.diagnosis) {
        throw new Error(payload.error || "Diagnosis failed");
      }

      setDiagnosis(payload.diagnosis as DiagnosisResult);
      setDiagnosedAt(new Date().toISOString());
      onNotify("success", t.toasts.diagnosisReadyTitle, t.toasts.diagnosisReadyDesc);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unable to complete diagnostic.";
      onNotify("error", t.toasts.apiErrorTitle, msg);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveCurrent = async () => {
    if (!diagnosis || savedCurrentResult) return;

    let persistedImage = imagePreview;
    if (imagePreview && imagePreview.startsWith("data:")) {
      try {
        const thumb = await compressImageToBase64(imagePreview, "image/jpeg");
        persistedImage = thumb.dataUrl;
      } catch {
        persistedImage = "";
      }
    }

    const record: ScanRecord = {
      id: `scan-${Date.now()}`,
      createdAt: diagnosedAt || new Date().toISOString(),
      province,
      district: district.trim(),
      crop,
      growthStage,
      symptoms: symptoms.trim(),
      imagePreview: persistedImage || undefined,
      diagnosis,
      isDemo: false,
    };

    onSaveRecord(record);
    setSavedCurrentResult(true);
    onNotify("success", t.toasts.savedHistoryTitle, t.toasts.savedHistoryDesc);
  };

  const loadingSteps = [
    t.doctor.loadingStep1,
    t.doctor.loadingStep2,
    t.doctor.loadingStep3,
  ];

  const inputClass =
    "mt-1.5 block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 dark:border-[#23332C] dark:bg-[#0B1210] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E]/20";

  return (
    <div className="space-y-5">
      <p className="no-print animate-rise-in text-sm text-slate-600 dark:text-slate-300">
        {t.pageSubtitles.doctor}
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Panel: Input Controls */}
        <form
          onSubmit={handleRunDiagnostic}
          className="no-print glass-surface animate-rise-in stagger-1 space-y-5 rounded-xl p-6 lg:col-span-5"
        >
          <div>
            <h2 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
              {t.doctor.inputSectionTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.doctor.inputSectionDesc}
            </p>
          </div>

          {/* 3 One-Click Demo Case Buttons */}
          <div className="space-y-2 border-y border-slate-100 py-4 dark:border-[#23332C]">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.doctor.demoCasesLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {DEMO_CASES.map((demo) => {
                const isSelected = activeDemoId === demo.id;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => handleLoadDemo(demo)}
                    className={`btn-antigravity rounded-lg border px-3 py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                      isSelected
                        ? "border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:border-[#22C55E] dark:bg-[#22C55E]/15 dark:text-[#22C55E]"
                        : "border-slate-200 bg-[#F4F7F4]/80 text-slate-700 hover:border-[#14532D]/40 hover:bg-[#F4F7F4] dark:border-[#23332C] dark:bg-[#0B1210]/80 dark:text-slate-300 dark:hover:border-[#22C55E]/40"
                    }`}
                  >
                    {demo.label[language]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Province & District */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="doc-province"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.doctor.provinceLabel}
              </label>
              <select
                id="doc-province"
                value={province}
                onChange={(e) => handleProvinceSelect(e.target.value as ProvinceId)}
                className={inputClass}
              >
                {PROVINCES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label[language]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="doc-district"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.doctor.districtLabel}
              </label>
              <input
                id="doc-district"
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder={t.doctor.districtPlaceholder}
                className={inputClass}
              />
            </div>
          </div>

          {/* Smart District Suggestions */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-400 dark:text-slate-500">{t.doctor.suggestedZones}</span>
            {currentProvinceObj.districts.map((dist) => (
              <button
                key={dist}
                type="button"
                onClick={() => setDistrict(dist)}
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  district === dist
                    ? "bg-[#14532D] text-white dark:bg-[#22C55E] dark:text-[#07140C]"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 dark:bg-[#0B1210] dark:text-slate-300 dark:hover:bg-[#1A2923]"
                }`}
              >
                {dist}
              </button>
            ))}
          </div>

          {/* Crop & Growth Stage */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="doc-crop"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.doctor.cropLabel}
              </label>
              <select
                id="doc-crop"
                value={crop}
                onChange={(e) => setCrop(e.target.value as CropId)}
                className={inputClass}
              >
                {CROPS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label[language]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="doc-stage"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.doctor.stageLabel}
              </label>
              <select
                id="doc-stage"
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value as GrowthStageId)}
                className={inputClass}
              >
                {GROWTH_STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label[language]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Multimodal Photo Dropzone */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              {t.doctor.photoLabel}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />

            {imagePreview ? (
              <div className="mt-1.5 overflow-hidden rounded-lg border border-slate-200 bg-[#F4F7F4]/50 dark:border-[#23332C] dark:bg-[#0B1210]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-[#0B1210]">
                  <img
                    src={imagePreview}
                    alt="Uploaded crop leaf specimen"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isAnalyzing ? "scale-[1.03]" : "scale-100"
                    }`}
                  />

                  {/* Cinematic Laser / Radar Scanning Sweep Overlay while Analyzing */}
                  {isAnalyzing && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B1210]/25"
                    >
                      {/* Viewfinder Corner Brackets */}
                      <span className="absolute start-3 top-3 h-5 w-5 border-s-2 border-t-2 border-[#4ADE80]/90" />
                      <span className="absolute end-3 top-3 h-5 w-5 border-e-2 border-t-2 border-[#4ADE80]/90" />
                      <span className="absolute bottom-3 start-3 h-5 w-5 border-b-2 border-s-2 border-[#4ADE80]/90" />
                      <span className="absolute bottom-3 end-3 h-5 w-5 border-b-2 border-e-2 border-[#4ADE80]/90" />

                      {/* Sweeping Glowing Laser Beam */}
                      <div className="animate-radar-sweep absolute inset-x-0 top-0 h-full">
                        <div className="h-14 w-full bg-gradient-to-b from-transparent via-[#22C55E]/20 to-[#4ADE80]/35" />
                        <div className="h-0.5 w-full bg-[#4ADE80] shadow-[0_0_18px_3px_rgba(34,197,94,0.9)]" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs">
                  <div className="min-w-0 truncate text-slate-600 dark:text-slate-300">
                    <span className="font-medium text-[#1E293B] dark:text-slate-100">
                      {imageFileName}
                    </span>
                    {imageFileSize && (
                      <span className="ms-2 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                        · {imageFileSize}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 dark:border-[#23332C] dark:bg-[#131E1A] dark:text-slate-200 dark:hover:bg-[#1A2923]"
                    >
                      <RefreshCw className="h-3 w-3" aria-hidden="true" />
                      <span>{t.doctor.replacePhoto}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#DC2626] hover:bg-red-50 dark:border-[#23332C] dark:bg-[#131E1A] dark:text-[#F87171] dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>{t.doctor.removePhoto}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-7 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                  isDragging
                    ? "border-[#14532D] bg-[#14532D]/5 dark:border-[#22C55E] dark:bg-[#22C55E]/10"
                    : "border-slate-300/90 bg-[#F4F7F4]/60 hover:border-[#14532D]/50 hover:bg-[#F4F7F4] dark:border-[#23332C] dark:bg-[#0B1210]/70 dark:hover:border-[#22C55E]/50"
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#14532D] shadow-xs dark:bg-[#131E1A] dark:text-[#22C55E]">
                  <ImagePlus className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs font-semibold text-[#1E293B] dark:text-slate-100">
                  {t.doctor.photoDropHint}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {t.doctor.photoSubHint}
                </p>
              </div>
            )}
          </div>

          {/* Symptom Description with Web Speech Voice Input */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="doc-symptoms"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.doctor.symptomsLabel}
              </label>

              <button
                type="button"
                onClick={handleToggleVoice}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                  isListening
                    ? "border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626] dark:border-[#EF4444]/40 dark:bg-[#EF4444]/15 dark:text-[#FCA5A5]"
                    : "border-slate-200 bg-[#F4F7F4] text-[#14532D] hover:bg-[#14532D]/10 dark:border-[#23332C] dark:bg-[#0B1210] dark:text-[#22C55E] dark:hover:bg-[#22C55E]/10"
                }`}
              >
                {isListening ? (
                  <>
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-75 dark:bg-[#F87171]" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DC2626] dark:bg-[#F87171]" />
                    </span>
                    <MicOff className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{t.doctor.voiceListening}</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{t.doctor.voiceStart}</span>
                  </>
                )}
              </button>
            </div>

            <textarea
              id="doc-symptoms"
              rows={3}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder={t.doctor.symptomsPlaceholder}
              className={`${inputClass} resize-y py-2.5 leading-relaxed`}
            />
          </div>

          {/* Primary CTA */}
          <button
            type="submit"
            disabled={isAnalyzing}
            className="btn-antigravity flex w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(20,83,45,0.5)] hover:bg-[#114525] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:bg-[#22C55E] dark:text-[#07140C] dark:shadow-[0_10px_24px_-8px_rgba(34,197,94,0.45)] dark:hover:bg-[#16A34A] dark:focus-visible:outline-[#22C55E]"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
                <span>{t.doctor.analyzing}</span>
              </>
            ) : (
              <>
                <ScanSearch className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.doctor.runDiagnostic}</span>
              </>
            )}
          </button>
        </form>

        {/* Right Panel: Structured Diagnostic Output */}
        <div className="lg:col-span-7">
          {isAnalyzing ? (
            <div className="glass-surface animate-rise-in rounded-xl p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* Floating Active AI Diagnostic Status Orb with Pulsing Ring */}
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="animate-orb-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#14532D]/45 dark:border-[#22C55E]/60"
                    />
                    <div className="animate-float-idle relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#14532D] to-[#1E6B3C] text-white shadow-[0_0_24px_-4px_rgba(20,83,45,0.55)] dark:from-[#22C55E] dark:to-[#15803D] dark:text-[#07140C] dark:shadow-[0_0_28px_-4px_rgba(34,197,94,0.6)]">
                      <ScanSearch className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
                      {t.doctor.analyzing}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {currentProvinceObj.label[language]} · {crop}
                    </p>
                  </div>
                </div>

                {imagePreview && (
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#14532D]/25 dark:border-[#22C55E]/35">
                    <img
                      src={imagePreview}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-85"
                    />
                    <div className="animate-radar-sweep pointer-events-none absolute inset-x-0 top-0 h-full">
                      <div className="h-6 w-full bg-gradient-to-b from-transparent to-[#4ADE80]/40" />
                      <div className="h-0.5 w-full bg-[#4ADE80] shadow-[0_0_10px_2px_rgba(34,197,94,0.9)]" />
                    </div>
                  </div>
                )}
              </div>

              {/* 3-Step Multi-Stage Progress Indicator */}
              <div className="mt-6 space-y-3 border-t border-slate-200/70 pt-6 dark:border-[#23332C]">
                {loadingSteps.map((stepText, index) => {
                  const stepNum = index + 1;
                  const isDone = loadingStep > stepNum;
                  const isCurrent = loadingStep === stepNum;
                  return (
                    <div
                      key={stepNum}
                      className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                        isCurrent
                          ? "bg-[#F4F7F4] font-medium text-[#14532D] dark:bg-[#0B1210] dark:text-[#22C55E]"
                          : isDone
                            ? "text-slate-600 dark:text-slate-300"
                            : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#14532D] dark:text-[#22C55E]"
                          aria-hidden="true"
                        />
                      ) : isCurrent ? (
                        <Loader2
                          className="h-4 w-4 shrink-0 animate-spin text-[#14532D] dark:text-[#22C55E]"
                          aria-hidden="true"
                        />
                      ) : (
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center font-mono text-[11px] tabular-nums">
                          {stepNum}
                        </span>
                      )}
                      <span>{stepText}</span>
                    </div>
                  );
                })}
              </div>

              {/* Subtle Skeleton Lines */}
              <div className="mt-6 space-y-2.5 pt-2">
                <div className="h-3 w-2/3 animate-pulse rounded bg-slate-100 dark:bg-[#23332C]" />
                <div className="h-3 w-full animate-pulse rounded bg-slate-100 dark:bg-[#23332C]" />
                <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-[#23332C]" />
              </div>
            </div>
          ) : diagnosis ? (
            <DiagnosticReportCard
              diagnosis={diagnosis}
              language={language}
              province={province}
              district={district}
              crop={crop}
              growthStage={growthStage}
              imagePreview={imagePreview || undefined}
              symptoms={symptoms}
              createdAt={diagnosedAt}
              isSaved={savedCurrentResult}
              onSave={handleSaveCurrent}
              showSpecimenPhoto={false}
              isOnline={isOnline}
            />
          ) : (
            <div className="glass-surface animate-rise-in stagger-2 rounded-xl p-8 sm:p-10">
              <div className="max-w-lg">
                <div className="animate-float-idle flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F7F4] text-[#14532D] shadow-xs dark:bg-[#0B1210] dark:text-[#22C55E]">
                  <ScanSearch className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#1E293B] dark:text-slate-100">
                  {t.doctor.reportEmptyTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.doctor.reportEmptyDesc}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-xs text-slate-600 dark:border-[#23332C] dark:text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <span className="font-mono font-semibold text-[#14532D] dark:text-[#22C55E]">
                      01.
                    </span>
                    <span>{t.doctor.reportFeature1}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="font-mono font-semibold text-[#14532D] dark:text-[#22C55E]">
                      02.
                    </span>
                    <span>{t.doctor.reportFeature2}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="font-mono font-semibold text-[#14532D] dark:text-[#22C55E]">
                      03.
                    </span>
                    <span>{t.doctor.reportFeature3}</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
