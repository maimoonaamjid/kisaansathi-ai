import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookmarkCheck,
  BookmarkPlus,
  Check,
  CloudSun,
  Clock,
  FlaskConical,
  MessageCircle,
  Printer,
  ShieldAlert,
  Sprout,
  Square,
  Volume2,
} from "lucide-react";
import {
  CropId,
  DiagnosisResult,
  GrowthStageId,
  Language,
  ProvinceId,
} from "../types";
import { TRANSLATIONS } from "../data/i18n";
import {
  getCropLabel,
  getProvinceLabel,
  getStageLabel,
} from "../data/agroData";
import { SeverityIndicator } from "./SeverityIndicator";
import { CostDosageCalculator } from "./CostDosageCalculator";
import { AnimatedCounter } from "./AnimatedCounter";
import { AnimatedMeterBar } from "./AnimatedMeterBar";
import { FollowUpChatDrawer } from "./FollowUpChatDrawer";

interface DiagnosticReportCardProps {
  diagnosis: DiagnosisResult;
  language: Language;
  province: ProvinceId;
  district: string;
  crop: CropId;
  growthStage: GrowthStageId;
  imagePreview?: string;
  symptoms?: string;
  createdAt?: string;
  isDemo?: boolean;
  isSaved?: boolean;
  onSave?: () => void;
  showSpecimenPhoto?: boolean;
  isOnline?: boolean;
}

type PlanTab = "organic" | "chemical" | "weather";

export function DiagnosticReportCard({
  diagnosis,
  language,
  province,
  district,
  crop,
  growthStage,
  imagePreview,
  symptoms,
  createdAt,
  isDemo,
  isSaved = false,
  onSave,
  showSpecimenPhoto = false,
  isOnline = true,
}: DiagnosticReportCardProps) {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<PlanTab>("organic");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speechSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined";

  const stopSpeech = useCallback(() => {
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setIsSpeaking(false);
  }, [speechSupported]);

  // Stop audio playback cleanly when report, language, or modal unmounts
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [diagnosis.diseaseName, createdAt, language, stopSpeech]);

  const handleToggleAudio = () => {
    if (!speechSupported) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const topOrganic = diagnosis.organicSteps.slice(0, 3);
      const speechSegments = [
        `${t.doctor.audioReadingPrefix} ${diagnosis.diseaseName}.`,
        `${t.doctor.severityLabel}: ${t.severity[diagnosis.severity]}.`,
        diagnosis.executiveSummary,
        topOrganic.length > 0
          ? `${t.doctor.audioOrganicPrefix} ${topOrganic
              .map((step, i) => `${i + 1}. ${step}`)
              .join(" ")}`
          : "",
      ].filter(Boolean);

      const utterance = new SpeechSynthesisUtterance(speechSegments.join(" "));
      utterance.lang = language === "ur" ? "ur-PK" : "en-PK";
      utterance.rate = 0.96;

      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const matchedVoice =
          language === "ur"
            ? voices.find((v) => v.lang.toLowerCase().startsWith("ur"))
            : voices.find((v) => v.lang.toLowerCase() === "en-pk") ||
              voices.find((v) => v.lang.toLowerCase().startsWith("en-gb")) ||
              voices.find((v) => v.lang.toLowerCase().startsWith("en"));
        if (matchedVoice) {
          utterance.voice = matchedVoice;
        }
      }

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  const confidenceBarColor =
    diagnosis.confidenceScore >= 80
      ? "bg-[#14532D] dark:bg-[#22C55E]"
      : diagnosis.confidenceScore >= 60
        ? "bg-[#D97706] dark:bg-[#F59E0B]"
        : "bg-slate-500 dark:bg-slate-400";

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = createdAt
    ? new Intl.DateTimeFormat(language === "ur" ? "ur-PK" : "en-PK", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(createdAt))
    : new Intl.DateTimeFormat(language === "ur" ? "ur-PK" : "en-PK", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date());

  const whatsappHref = useMemo(() => {
    const location = district
      ? `${district}, ${getProvinceLabel(province, language)}`
      : getProvinceLabel(province, language);

    const prioritySteps =
      diagnosis.chemicalControl.isNeeded &&
      (diagnosis.severity === "High" || diagnosis.severity === "Critical")
        ? [...diagnosis.chemicalControl.steps, ...diagnosis.organicSteps].slice(0, 3)
        : [...diagnosis.organicSteps, ...diagnosis.weatherAndPrevention].slice(0, 3);

    const lines = [
      `*${t.appName} — ${t.history.modalTitle}*`,
      `• ${t.doctor.cropLabel}: ${getCropLabel(crop, language)} (${getStageLabel(growthStage, language)})`,
      `• ${t.doctor.provinceLabel}: ${location}`,
      `• ${t.history.colDiagnosis}: *${diagnosis.diseaseName}*${
        diagnosis.scientificName ? ` _(${diagnosis.scientificName})_` : ""
      }`,
      `• ${t.doctor.severityLabel}: ${t.severity[diagnosis.severity]} | ${t.doctor.confidenceLabel}: ${diagnosis.confidenceScore}%`,
      `• ${t.doctor.recoveryWindowLabel}: ${diagnosis.estimatedRecoveryWindow}`,
      "",
      `*Top 3 Action Steps:*`,
      ...prioritySteps.map((step, i) => `${i + 1}. ${step}`),
      "",
      `_${t.footerDisclaimer}_`,
    ];

    return `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [diagnosis, language, province, district, crop, growthStage, t]);

  const tabs: { id: PlanTab; label: string; Icon: typeof Sprout }[] = [
    { id: "organic", label: t.doctor.tabOrganic, Icon: Sprout },
    { id: "chemical", label: t.doctor.tabChemical, Icon: FlaskConical },
    { id: "weather", label: t.doctor.tabWeather, Icon: CloudSun },
  ];

  return (
    <div className="print-surface glass-surface glass-lift animate-rise-in rounded-xl">
      {/* Print-Only Masthead */}
      <div className="print-only hidden border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-base font-bold text-[#14532D]">{t.appName}</p>
            <p className="text-xs text-slate-500">{t.versionBadge}</p>
          </div>
          <p className="font-mono text-xs text-slate-600 tabular-nums">{formattedDate}</p>
        </div>
      </div>

      {/* Diagnosis Header Section */}
      <div className="border-b border-slate-100 p-6 dark:border-[#23332C]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{getCropLabel(crop, language)}</span>
              <span aria-hidden="true">·</span>
              <span>{getStageLabel(growthStage, language)}</span>
              <span aria-hidden="true">·</span>
              <span>
                {district
                  ? `${district}, ${getProvinceLabel(province, language)}`
                  : getProvinceLabel(province, language)}
              </span>
              {isDemo && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-400 dark:text-slate-500">
                    {t.doctor.demoTag}
                  </span>
                </>
              )}
            </div>

            <h2 className="mt-2 text-xl font-bold tracking-tight text-[#1E293B] dark:text-slate-100 sm:text-2xl">
              {diagnosis.diseaseName}
            </h2>

            {diagnosis.scientificName && (
              <p className="mt-0.5 text-sm italic text-slate-500 dark:text-slate-400">
                {diagnosis.scientificName}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {speechSupported && (
              <button
                type="button"
                onClick={handleToggleAudio}
                aria-pressed={isSpeaking}
                className={`no-print btn-antigravity inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                  isSpeaking
                    ? "border-[#DC2626]/35 bg-[#DC2626]/10 text-[#DC2626] dark:border-[#EF4444]/40 dark:bg-[#EF4444]/15 dark:text-[#FCA5A5]"
                    : "border-[#14532D]/25 bg-white/85 text-[#14532D] hover:bg-white dark:border-[#22C55E]/35 dark:bg-[#131E1A]/90 dark:text-[#22C55E] dark:hover:bg-[#1A2923]"
                }`}
              >
                {isSpeaking ? (
                  <>
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-75 dark:bg-[#F87171]" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DC2626] dark:bg-[#F87171]" />
                    </span>
                    <Square className="h-3 w-3 shrink-0 fill-current" aria-hidden="true" />
                    <span>{t.doctor.stopAudio}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.doctor.listenAdvice}</span>
                  </>
                )}
              </button>
            )}
            <SeverityIndicator severity={diagnosis.severity} language={language} size="md" />
          </div>
        </div>

        {/* Confidence Meter + Recovery Window */}
        <div className="mt-5 grid grid-cols-1 gap-4 rounded-lg bg-[#F4F7F4]/80 p-4 sm:grid-cols-2 dark:bg-[#0B1210]/70">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-300">
                {t.doctor.confidenceLabel}
              </span>
              <span className="font-mono font-semibold text-[#1E293B] tabular-nums dark:text-slate-100">
                <AnimatedCounter value={diagnosis.confidenceScore} />%
              </span>
            </div>
            <div className="mt-2">
              <AnimatedMeterBar
                percentage={diagnosis.confidenceScore}
                barClassName={confidenceBarColor}
                trackClassName="bg-slate-200/80 dark:bg-[#23332C]"
                delayMs={120}
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5 sm:border-s sm:border-slate-200/80 sm:ps-4 dark:sm:border-[#23332C]">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D] dark:text-[#22C55E]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.doctor.recoveryWindowLabel}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#1E293B] dark:text-slate-100">
                {diagnosis.estimatedRecoveryWindow}
              </p>
            </div>
          </div>
        </div>

        {/* Optional Specimen Preview */}
        {showSpecimenPhoto && (imagePreview || symptoms) && (
          <div className="mt-4 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row dark:border-[#23332C]">
            {imagePreview && (
              <img
                src={imagePreview}
                alt={diagnosis.diseaseName}
                referrerPolicy="no-referrer"
                className="h-28 w-full rounded-lg border border-slate-200 object-cover sm:w-40 shrink-0 dark:border-[#23332C]"
              />
            )}
            {symptoms && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.history.farmerNotes}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {symptoms}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Executive Summary & Likely Cause */}
      <div className="grid grid-cols-1 gap-5 border-b border-slate-100 p-6 md:grid-cols-2 dark:border-[#23332C]">
        <div>
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.doctor.executiveSummary}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#1E293B] dark:text-slate-100">
            {diagnosis.executiveSummary}
          </p>
        </div>

        <div className="md:border-s md:border-slate-100 md:ps-5 dark:md:border-[#23332C]">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.doctor.likelyCause}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {diagnosis.likelyCause}
          </p>
        </div>
      </div>

      {/* Tabbed Action Plan + Cost & Dosage Estimator */}
      <div className="space-y-6 p-6">
        <div>
          {/* Interactive Tabs */}
          <div
            role="tablist"
            aria-label="Treatment and Prevention Action Plan"
            className="no-print mb-5 flex flex-wrap gap-1 rounded-lg bg-[#F4F7F4] p-1 dark:bg-[#0B1210]"
          >
            {tabs.map(({ id, label, Icon }) => {
              const isSelected = activeTab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                    isSelected
                      ? "bg-white text-[#14532D] shadow-xs dark:bg-[#131E1A] dark:text-[#22C55E]"
                      : "text-slate-600 hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab A: Organic & Low-Cost */}
          <div className={activeTab === "organic" ? "block" : "hidden print:block print:mb-5"}>
            <h4 className="print-only hidden mb-2 text-sm font-bold text-[#14532D]">
              {t.doctor.tabOrganic}
            </h4>
            <ol className="space-y-3">
              {diagnosis.organicSteps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#14532D]/10 font-mono text-[11px] font-semibold text-[#14532D] tabular-nums dark:bg-[#22C55E]/15 dark:text-[#22C55E]">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Tab B: Chemical Control */}
          <div className={activeTab === "chemical" ? "block" : "hidden print:block print:mb-5"}>
            <h4 className="print-only hidden mb-2 text-sm font-bold text-[#14532D]">
              {t.doctor.tabChemical}
            </h4>
            {!diagnosis.chemicalControl.isNeeded && (
              <div className="mb-4 rounded-lg border border-[#14532D]/20 bg-[#F4F7F4] px-4 py-3 text-xs font-medium text-[#14532D] dark:border-[#22C55E]/25 dark:bg-[#0B1210] dark:text-[#4ADE80]">
                {t.doctor.chemicalNotPrimary}
              </div>
            )}

            <p className="mb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {diagnosis.chemicalControl.recommendationSummary}
            </p>

            <ol className="space-y-3">
              {diagnosis.chemicalControl.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-[11px] font-semibold text-slate-700 tabular-nums dark:bg-[#0B1210] dark:text-slate-300">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {/* Explicit Safety & PPE Caution */}
            <div className="mt-5 rounded-lg border border-[#D97706]/30 bg-[#D97706]/6 p-4 dark:border-[#F59E0B]/30 dark:bg-[#F59E0B]/10">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309] dark:text-[#FBBF24]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#92400E] dark:text-[#FCD34D]">
                    {t.doctor.chemicalSafetyHeading}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {diagnosis.chemicalControl.ppeAndSafetyNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tab C: Weather & Prevention */}
          <div className={activeTab === "weather" ? "block" : "hidden print:block"}>
            <h4 className="print-only hidden mb-2 text-sm font-bold text-[#14532D]">
              {t.doctor.tabWeather}
            </h4>
            <ul className="space-y-3">
              {diagnosis.weatherAndPrevention.map((tip, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#14532D]/10 text-[#14532D] dark:bg-[#22C55E]/15 dark:text-[#22C55E]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Per-Acre / Kanal Treatment Quantity & Cost Estimator */}
        <CostDosageCalculator
          mode="treatment"
          language={language}
          severity={diagnosis.severity}
          chemicalNeeded={diagnosis.chemicalControl.isNeeded}
        />

        {/* Collapsible Context-Aware Follow-Up Chat ("Ask About This Scan") */}
        <FollowUpChatDrawer
          diagnosis={diagnosis}
          language={language}
          province={province}
          district={district}
          crop={crop}
          growthStage={growthStage}
          scanKey={`${diagnosis.diseaseName}-${createdAt || "live"}-${crop}-${province}`}
          isOnline={isOnline}
        />
      </div>

      {/* Action Footer Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-b-xl border-t border-slate-100 bg-[#F4F7F4]/50 px-6 py-4 dark:border-[#23332C] dark:bg-[#0B1210]/50">
        <span className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
          {formattedDate}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {onSave && (
            <button
              type="button"
              onClick={onSave}
              disabled={isSaved}
              className={`btn-antigravity inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                isSaved
                  ? "cursor-default border border-[#14532D]/25 bg-[#14532D]/10 text-[#14532D] dark:border-[#22C55E]/30 dark:bg-[#22C55E]/12 dark:text-[#4ADE80]"
                  : "bg-[#14532D] text-white shadow-xs hover:bg-[#114525] dark:bg-[#22C55E] dark:text-[#07140C] dark:hover:bg-[#16A34A]"
              }`}
            >
              {isSaved ? (
                <BookmarkCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <BookmarkPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{isSaved ? t.doctor.savedInHistory : t.doctor.saveToHistory}</span>
            </button>
          )}

          {/* Share to WhatsApp */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-antigravity inline-flex items-center gap-1.5 rounded-lg border border-[#14532D]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#14532D] whitespace-nowrap hover:bg-[#F4F7F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:border-[#22C55E]/35 dark:bg-[#131E1A] dark:text-[#22C55E] dark:hover:bg-[#1A2923] dark:focus-visible:outline-[#22C55E]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.doctor.shareWhatsApp}</span>
          </a>

          <button
            type="button"
            onClick={handlePrint}
            className="btn-antigravity inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] whitespace-nowrap hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:border-[#23332C] dark:bg-[#131E1A] dark:text-slate-200 dark:hover:bg-[#1A2923]"
          >
            <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.doctor.printReport}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
