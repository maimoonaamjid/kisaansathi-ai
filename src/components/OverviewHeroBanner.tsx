import {
  ArrowRight,
  CalendarRange,
  Globe2,
  MapPin,
  MessageSquareText,
  ScanSearch,
  Sparkles,
} from "lucide-react";
import { Language, ProvinceId } from "../types";
import { TRANSLATIONS } from "../data/i18n";
import { getProvinceShortLabel } from "../data/agroData";

interface OverviewHeroBannerProps {
  language: Language;
  activeProvince: ProvinceId;
  isOnline: boolean;
  onStartCropScan: () => void;
  onOpenChatbot: () => void;
}

export function OverviewHeroBanner({
  language,
  activeProvince,
  isOnline,
  onStartCropScan,
  onOpenChatbot,
}: OverviewHeroBannerProps) {
  const t = TRANSLATIONS[language];

  return (
    <section
      aria-label={t.hero.badge}
      className="glass-surface animate-rise-in relative overflow-hidden rounded-2xl p-6 sm:p-8"
    >
      {/* Ambient Emerald-to-Gold Drifting Gradient Mesh & Glowing Floating Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#14532D]/[0.09] via-transparent to-[#D97706]/[0.09] dark:from-[#22C55E]/[0.14] dark:via-[#0F3325]/[0.18] dark:to-[#F59E0B]/[0.12]" />
        <div
          className="animate-drift-a absolute -start-16 -top-20 h-64 w-64 rounded-full blur-[72px] opacity-60 dark:opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(20, 83, 45, 0.34) 0%, rgba(34, 197, 94, 0.14) 55%, transparent 78%)",
          }}
        />
        <div
          className="animate-drift-b absolute -bottom-24 end-10 h-72 w-72 rounded-full blur-[80px] opacity-55 dark:opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(217, 119, 6, 0.28) 0%, rgba(251, 191, 36, 0.14) 52%, transparent 76%)",
          }}
        />
        <div
          className="animate-drift-c absolute end-1/3 top-4 h-44 w-44 rounded-full blur-[64px] opacity-40 dark:opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.28) 0%, transparent 72%)",
          }}
        />
      </div>

      {/* Hero 2-Column Content */}
      <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* Left: Badge, Headline, Subtitle, Dual CTAs */}
        <div className="space-y-4 lg:col-span-7 xl:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/20 bg-white/75 px-3.5 py-1 text-xs font-semibold text-[#14532D] shadow-xs backdrop-blur-md dark:border-[#22C55E]/30 dark:bg-[#0B1210]/65 dark:text-[#4ADE80]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </div>

          <h2 className="max-w-2xl text-2xl font-bold tracking-tight text-[#1E293B] [text-wrap:balance] dark:text-slate-50 sm:text-3xl lg:text-[2rem] lg:leading-[1.2]">
            {t.hero.headline}
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.hero.subtitle}
          </p>

          {/* Dual CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onStartCropScan}
              className="btn-antigravity inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shadow-[0_12px_26px_-8px_rgba(20,83,45,0.6)] hover:bg-[#114525] hover:shadow-[0_16px_30px_-8px_rgba(20,83,45,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:bg-[#22C55E] dark:text-[#07140C] dark:shadow-[0_10px_28px_-6px_rgba(34,197,94,0.55)] dark:hover:bg-[#16A34A] dark:focus-visible:outline-[#22C55E] sm:text-sm"
            >
              <ScanSearch className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.ctaScan}</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onOpenChatbot}
              className="btn-antigravity inline-flex items-center gap-2 rounded-xl border border-[#14532D]/20 bg-white/80 px-5 py-2.5 text-xs font-semibold text-[#14532D] whitespace-nowrap shadow-xs backdrop-blur-md hover:border-[#14532D]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:border-[#22C55E]/30 dark:bg-[#131E1A]/80 dark:text-[#4ADE80] dark:hover:border-[#22C55E]/50 dark:hover:bg-[#131E1A] dark:focus-visible:outline-[#22C55E] sm:text-sm"
            >
              <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.ctaChat}</span>
            </button>
          </div>
        </div>

        {/* Right (Desktop Only): Animated Floating Live Field Telemetry Card */}
        <div className="hidden lg:col-span-5 lg:block xl:col-span-4">
          <div className="animate-float-idle rounded-2xl border border-white/70 bg-white/70 p-5 shadow-[0_18px_38px_-16px_rgba(20,83,45,0.22)] backdrop-blur-xl dark:border-[#22C55E]/25 dark:bg-[#0B1210]/72 dark:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.65)]">
            <div className="flex items-center gap-3.5 border-b border-slate-200/70 pb-4 dark:border-[#23332C]">
              {/* Pulsing Emerald AI Status Ring */}
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                <span
                  aria-hidden="true"
                  className={`animate-orb-ring pointer-events-none absolute inset-0 rounded-full border-2 ${
                    isOnline
                      ? "border-[#14532D]/45 dark:border-[#22C55E]/65"
                      : "border-[#D97706]/45 dark:border-[#F59E0B]/65"
                  }`}
                />
                <div
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full shadow-sm ${
                    isOnline
                      ? "bg-gradient-to-br from-[#14532D] to-[#1E6B3C] text-white dark:from-[#22C55E] dark:to-[#15803D] dark:text-[#07140C]"
                      : "bg-gradient-to-br from-[#D97706] to-[#B45309] text-white dark:from-[#F59E0B] dark:to-[#D97706] dark:text-[#0B1210]"
                  }`}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-xs font-bold text-[#1E293B] dark:text-slate-100">
                  {t.hero.telemetryTitle}
                </p>
                <p
                  className={`mt-0.5 text-[11px] font-semibold ${
                    isOnline
                      ? "text-[#14532D] dark:text-[#4ADE80]"
                      : "text-[#B45309] dark:text-[#FBBF24]"
                  }`}
                >
                  {isOnline ? t.hero.telemetryOnline : t.hero.telemetryOffline}
                </p>
              </div>
            </div>

            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <CalendarRange className="h-3.5 w-3.5 shrink-0 text-[#14532D] dark:text-[#22C55E]" aria-hidden="true" />
                  <span>{t.hero.telemetrySeasonLabel}</span>
                </dt>
                <dd className="font-semibold text-[#1E293B] dark:text-slate-100">
                  {t.currentSeason}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Globe2 className="h-3.5 w-3.5 shrink-0 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                  <span>{t.hero.telemetryCoverageLabel}</span>
                </dt>
                <dd className="font-mono text-[11px] font-semibold text-[#1E293B] tabular-nums dark:text-slate-100">
                  {t.hero.telemetryCoverageValue}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#14532D] dark:text-[#22C55E]" aria-hidden="true" />
                  <span>{t.hero.telemetryRegionLabel}</span>
                </dt>
                <dd className="font-semibold text-[#14532D] dark:text-[#4ADE80]">
                  {getProvinceShortLabel(activeProvince, language)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
