import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  CloudSun,
  Droplets,
  Leaf,
  MapPin,
  Radar,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  ThermometerSnowflake,
  Wind,
} from "lucide-react";
import {
  CropId,
  Language,
  ProvinceId,
  ScanRecord,
  Theme,
} from "../types";
import { TRANSLATIONS } from "../data/i18n";
import {
  PROVINCES,
  REGIONAL_FIELD_ADVISORIES,
  REGIONAL_OUTBREAK_WATCH,
  SEASONAL_RISK_DATA,
  getCropLabel,
  getProvinceShortLabel,
} from "../data/agroData";
import { SeverityIndicator } from "./SeverityIndicator";
import { OverviewAnalyticsCharts } from "./OverviewAnalyticsCharts";
import { AnimatedCounter } from "./AnimatedCounter";
import { AnimatedMeterBar } from "./AnimatedMeterBar";
import { OverviewHeroBanner } from "./OverviewHeroBanner";

interface OverviewDashboardProps {
  records: ScanRecord[];
  language: Language;
  theme: Theme;
  activeProvince: ProvinceId;
  isOnline: boolean;
  onProvinceChange: (province: ProvinceId) => void;
  onViewReport: (record: ScanRecord) => void;
  onStartCropScan: () => void;
  onOpenChatbot: () => void;
  onStartScanWithCrop: (crop: CropId, province?: ProvinceId) => void;
  onOpenPlannerWithCrop: (crop: CropId, province?: ProvinceId) => void;
  onNavigateHistory: () => void;
}

export function OverviewDashboard({
  records,
  language,
  theme,
  activeProvince,
  isOnline,
  onProvinceChange,
  onViewReport,
  onStartCropScan,
  onOpenChatbot,
  onStartScanWithCrop,
  onOpenPlannerWithCrop,
  onNavigateHistory,
}: OverviewDashboardProps) {
  const t = TRANSLATIONS[language];
  const [selectedProvince, setSelectedProvince] = useState<ProvinceId | "ALL">("ALL");
  const [expandedCrop, setExpandedCrop] = useState<CropId | null>("Wheat");

  const hasDemoRecords = records.some((r) => r.isDemo);
  const fieldAdvisory = REGIONAL_FIELD_ADVISORIES[activeProvince];

  const handleSelectRegionContext = (province: ProvinceId) => {
    onProvinceChange(province);
    setSelectedProvince(province);
  };

  const kpis = useMemo(() => {
    const total = records.length;
    const lowRisk = records.filter((r) => r.diagnosis.severity === "Low").length;
    const highAlerts = records.filter(
      (r) => r.diagnosis.severity === "High" || r.diagnosis.severity === "Critical"
    ).length;

    const counts: Record<string, number> = {};
    for (const rec of records) {
      counts[rec.province] = (counts[rec.province] || 0) + 1;
    }
    let topProvince: ProvinceId | null = null;
    let maxCount = 0;
    for (const [prov, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        topProvince = prov as ProvinceId;
      }
    }

    return {
      total,
      lowRisk,
      highAlerts,
      topProvince,
      topProvinceCount: maxCount,
    };
  }, [records]);

  const filteredRisks = useMemo(() => {
    if (selectedProvince === "ALL") return SEASONAL_RISK_DATA;
    return SEASONAL_RISK_DATA.filter((item) => item.provinces.includes(selectedProvince));
  }, [selectedProvince]);

  const recentRecords = useMemo(() => records.slice(0, 5), [records]);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(language === "ur" ? "ur-PK" : "en-PK", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  const isSprayFavorable = fieldAdvisory.sprayStatus === "favorable";

  return (
    <div className="space-y-6">
      {/* Showstopping Animated Hero Banner */}
      <OverviewHeroBanner
        language={language}
        activeProvince={activeProvince}
        isOnline={isOnline}
        onStartCropScan={onStartCropScan}
        onOpenChatbot={onOpenChatbot}
      />

      {/* Subtle Context Bar */}
      <div className="animate-rise-in flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-600 dark:text-slate-300">{t.pageSubtitles.overview}</p>
        {hasDemoRecords && (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.overview.sampleDataNotice}
          </span>
        )}
      </div>

      {/* 4 Floating Glass KPI Metric Cards with Animated Counters */}
      <section aria-label="Key Metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Card 1: Total Scans */}
        <div className="glass-surface glass-lift animate-rise-in stagger-1 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.overview.kpiTotalScans}
            </p>
            <ScanSearch className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-[#1E293B] tabular-nums dark:text-slate-100">
            <AnimatedCounter value={kpis.total} />
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {t.overview.kpiTotalScansSub}
          </p>
        </div>

        {/* Card 2: Healthy / Low-Risk */}
        <div className="glass-surface glass-lift animate-rise-in stagger-2 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.overview.kpiHealthyLow}
            </p>
            <ShieldCheck className="h-4 w-4 text-[#14532D] dark:text-[#22C55E]" aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-[#14532D] tabular-nums dark:text-[#22C55E]">
            <AnimatedCounter value={kpis.lowRisk} />
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {t.overview.kpiHealthyLowSub}
          </p>
        </div>

        {/* Card 3: Active High-Risk Alerts */}
        <div className="glass-surface glass-lift animate-rise-in stagger-3 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.overview.kpiHighRisk}
            </p>
            <ShieldAlert
              className={`h-4 w-4 ${
                kpis.highAlerts > 0
                  ? "text-[#DC2626] dark:text-[#F87171]"
                  : "text-slate-400 dark:text-slate-500"
              }`}
              aria-hidden="true"
            />
          </div>
          <p
            className={`mt-3 font-mono text-3xl font-bold tracking-tight tabular-nums ${
              kpis.highAlerts > 0
                ? "text-[#DC2626] dark:text-[#F87171]"
                : "text-[#1E293B] dark:text-slate-100"
            }`}
          >
            <AnimatedCounter value={kpis.highAlerts} />
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {t.overview.kpiHighRiskSub}
          </p>
        </div>

        {/* Card 4: Most Monitored Region */}
        <div className="glass-surface glass-lift animate-rise-in stagger-4 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.overview.kpiMostMonitored}
            </p>
            <MapPin className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
          </div>
          <p className="mt-3 truncate text-2xl font-bold tracking-tight text-[#1E293B] dark:text-slate-100">
            {kpis.topProvince ? getProvinceShortLabel(kpis.topProvince, language) : "—"}
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {kpis.topProvince
              ? `${kpis.topProvinceCount} ${t.history.recordsCount} · ${t.overview.kpiMostMonitoredSub}`
              : t.overview.kpiMostMonitoredSub}
          </p>
        </div>
      </section>

      {/* Regional Seasonal Outbreak Watch (Pakistan) — Interactive Province Grid */}
      <section aria-label={t.overview.outbreakWatchTitle} className="space-y-3">
        <div className="animate-rise-in stagger-2 flex flex-wrap items-end justify-between gap-2">
          <div className="flex items-center gap-2">
            <Radar
              className="h-4 w-4 shrink-0 text-[#14532D] dark:text-[#22C55E]"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-sm font-semibold text-[#1E293B] dark:text-slate-100">
                {t.overview.outbreakWatchTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.overview.outbreakWatchDesc}
              </p>
            </div>
          </div>
          {selectedProvince !== "ALL" && (
            <button
              type="button"
              onClick={() => setSelectedProvince("ALL")}
              className="text-xs font-semibold text-[#14532D] hover:underline dark:text-[#22C55E]"
            >
              {t.overview.allPakistan}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {REGIONAL_OUTBREAK_WATCH.map((item, idx) => {
            const isActive = activeProvince === item.province;
            const pulseDotColor =
              item.severity === "Critical" || item.severity === "High"
                ? "bg-[#DC2626] dark:bg-[#F87171]"
                : item.severity === "Medium"
                  ? "bg-[#D97706] dark:bg-[#FBBF24]"
                  : "bg-[#14532D] dark:bg-[#22C55E]";
            const barColor =
              item.riskLevel >= 72
                ? "bg-[#DC2626] dark:bg-[#EF4444]"
                : item.riskLevel >= 55
                  ? "bg-[#D97706] dark:bg-[#F59E0B]"
                  : "bg-[#14532D] dark:bg-[#22C55E]";

            return (
              <button
                key={item.province}
                type="button"
                onClick={() => handleSelectRegionContext(item.province)}
                aria-pressed={isActive}
                className={`glass-surface glass-lift animate-rise-in stagger-${Math.min(
                  idx + 1,
                  5
                )} group flex flex-col justify-between rounded-xl p-4 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                  isActive
                    ? "ring-2 ring-[#14532D]/70 dark:ring-[#22C55E]/75"
                    : ""
                }`}
              >
                <div>
                  {/* Province Header + Pulsing Severity Dot */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span
                          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${pulseDotColor}`}
                        />
                        <span
                          className={`relative inline-flex h-2 w-2 rounded-full ${pulseDotColor}`}
                        />
                      </span>
                      <span className="truncate text-xs font-bold text-[#1E293B] dark:text-slate-100">
                        {getProvinceShortLabel(item.province, language)}
                      </span>
                    </div>
                    <SeverityIndicator severity={item.severity} language={language} />
                  </div>

                  {/* Primary Seasonal Threat */}
                  <p className="mt-2.5 line-clamp-2 text-xs font-semibold leading-snug text-[#1E293B] transition-colors group-hover:text-[#14532D] dark:text-slate-100 dark:group-hover:text-[#22C55E]">
                    {item.primaryThreat[language]}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.secondaryNote[language]}
                  </p>
                </div>

                {/* Animated Risk Meter + Active Context Footer */}
                <div className="mt-3.5 space-y-2 border-t border-slate-200/60 pt-2.5 dark:border-[#23332C]">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="truncate text-slate-500 dark:text-slate-400">
                      {getCropLabel(item.topCrop, language)}
                    </span>
                    <span className="font-mono font-semibold text-[#1E293B] tabular-nums dark:text-slate-100">
                      {item.riskLevel}%
                    </span>
                  </div>
                  <AnimatedMeterBar
                    percentage={item.riskLevel}
                    barClassName={barColor}
                    trackClassName="bg-slate-200/70 dark:bg-[#0B1210]/80"
                    delayMs={90 + idx * 65}
                  />
                  <div className="flex items-center justify-between pt-0.5 text-[10px]">
                    <span className="truncate text-slate-400 dark:text-slate-500">
                      {item.hotspotDistricts}
                    </span>
                    {isActive && (
                      <span className="ms-1 shrink-0 font-semibold text-[#14532D] dark:text-[#22C55E]">
                        ●
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Today's Field Advisory: Spray Suitability, Irrigation Tip, Humidity/Frost Watch */}
      <section
        aria-label={t.overview.fieldAdvisoryTitle}
        className="glass-surface glass-lift animate-rise-in stagger-3 rounded-xl p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 border-b border-slate-200/70 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#23332C]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="flex items-center gap-2">
              <CloudSun
                className="h-4 w-4 shrink-0 text-[#14532D] dark:text-[#22C55E]"
                aria-hidden="true"
              />
              <h2 className="text-sm font-semibold text-[#1E293B] dark:text-slate-100">
                {t.overview.fieldAdvisoryTitle}
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {getProvinceShortLabel(activeProvince, language)} · {t.currentSeason}
            </span>
            <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {fieldAdvisory.tempRange} · {fieldAdvisory.humidityPct}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F7F4]/80 p-1 dark:bg-[#0B1210]/75">
            {PROVINCES.map((prov) => (
              <button
                key={prov.id}
                type="button"
                onClick={() => onProvinceChange(prov.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                  activeProvince === prov.id
                    ? "bg-white text-[#14532D] shadow-xs dark:bg-[#131E1A] dark:text-[#22C55E]"
                    : "text-slate-600 hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {prov.shortLabel[language]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3 md:divide-x md:divide-slate-200/70 dark:md:divide-[#23332C]">
          {/* Col 1: Spraying Conditions */}
          <div className="space-y-2 md:pe-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Wind className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.overview.sprayingConditions}</span>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                  isSprayFavorable
                    ? "border-[#14532D]/20 bg-[#14532D]/8 text-[#14532D] dark:border-[#22C55E]/30 dark:bg-[#22C55E]/12 dark:text-[#4ADE80]"
                    : "border-[#D97706]/30 bg-[#D97706]/10 text-[#B45309] dark:border-[#F59E0B]/35 dark:bg-[#F59E0B]/12 dark:text-[#FBBF24]"
                }`}
              >
                {isSprayFavorable ? (
                  <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {isSprayFavorable ? t.overview.sprayFavorable : t.overview.sprayCaution}
                </span>
              </span>
            </div>
            <p className="text-xs font-medium text-[#1E293B] dark:text-slate-100">
              {t.overview.bestWindowLabel}: {fieldAdvisory.sprayWindow[language]}
            </p>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {fieldAdvisory.sprayNote[language]}
            </p>
          </div>

          {/* Col 2: Irrigation Tip */}
          <div className="space-y-2 md:px-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Droplets
                className="h-3.5 w-3.5 shrink-0 text-[#14532D] dark:text-[#22C55E]"
                aria-hidden="true"
              />
              <span>{t.overview.irrigationTipLabel}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              {fieldAdvisory.irrigationTip[language]}
            </p>
          </div>

          {/* Col 3: Humidity & Frost Watch */}
          <div className="space-y-2 md:ps-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <ThermometerSnowflake
                className="h-3.5 w-3.5 shrink-0 text-[#D97706] dark:text-[#FBBF24]"
                aria-hidden="true"
              />
              <span>{t.overview.humidityFrostLabel}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              {fieldAdvisory.humidityFrostWatch[language]}
            </p>
          </div>
        </div>
      </section>

      {/* Live Saved History Bar Charts */}
      <OverviewAnalyticsCharts records={records} language={language} theme={theme} />

      {/* Main 2-Column Dashboard Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Regional Seasonal Risk Overview */}
        <section className="glass-surface animate-rise-in stagger-5 rounded-xl p-6 lg:col-span-7">
          <div className="flex flex-col gap-4 border-b border-slate-200/70 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-[#23332C]">
            <div>
              <h2 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
                {t.overview.regionalRiskTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.overview.regionalRiskDesc}
              </p>
            </div>

            {/* Interactive Province Filter */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F7F4]/80 p-1 dark:bg-[#0B1210]/75">
              <button
                type="button"
                onClick={() => setSelectedProvince("ALL")}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedProvince === "ALL"
                    ? "bg-white text-[#14532D] shadow-xs dark:bg-[#131E1A] dark:text-[#22C55E]"
                    : "text-slate-600 hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {t.overview.allPakistan}
              </button>
              {PROVINCES.map((prov) => (
                <button
                  key={prov.id}
                  type="button"
                  onClick={() => setSelectedProvince(prov.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedProvince === prov.id
                      ? "bg-white text-[#14532D] shadow-xs dark:bg-[#131E1A] dark:text-[#22C55E]"
                      : "text-slate-600 hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {prov.shortLabel[language]}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-200/60 pt-2 dark:divide-[#23332C]">
            {filteredRisks.map((item, idx) => {
              const isExpanded = expandedCrop === item.cropId;
              const barColor =
                item.riskLevel >= 75
                  ? "bg-[#DC2626] dark:bg-[#EF4444]"
                  : item.riskLevel >= 60
                    ? "bg-[#D97706] dark:bg-[#F59E0B]"
                    : "bg-[#14532D] dark:bg-[#22C55E]";

              return (
                <div key={`${selectedProvince}-${item.cropId}`} className="py-4 first:pt-3 last:pb-1">
                  <button
                    type="button"
                    onClick={() => setExpandedCrop(isExpanded ? null : item.cropId)}
                    className="group w-full text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm font-semibold text-[#1E293B] transition-colors group-hover:text-[#14532D] dark:text-slate-100 dark:group-hover:text-[#22C55E]">
                            {getCropLabel(item.cropId, language)}
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                            ·
                          </span>
                          <span className="text-xs text-slate-600 dark:text-slate-300">
                            {item.threatName[language]}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-xs font-semibold text-[#1E293B] tabular-nums dark:text-slate-100">
                          {item.riskLevel}%
                        </span>
                        <SeverityIndicator severity={item.severity} language={language} />
                      </div>
                    </div>

                    {/* Smooth GPU-Animated Risk Progress Bar */}
                    <div className="mt-2.5">
                      <AnimatedMeterBar
                        percentage={item.riskLevel}
                        barClassName={barColor}
                        trackClassName="bg-slate-200/70 dark:bg-[#0B1210]/80"
                        delayMs={100 + idx * 75}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="animate-rise-in mt-3 flex flex-col gap-3 rounded-lg bg-[#F4F7F4]/85 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between dark:bg-[#0B1210]/70">
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {item.summary[language]}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span>
                            {t.overview.peakSeason}:{" "}
                            <strong className="font-medium text-slate-700 dark:text-slate-200">
                              {item.peakWindow[language]}
                            </strong>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {item.provinces
                              .map((p) => getProvinceShortLabel(p, language))
                              .join(" / ")}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            onStartScanWithCrop(
                              item.cropId,
                              selectedProvince === "ALL" ? item.provinces[0] : selectedProvince
                            )
                          }
                          className="btn-antigravity rounded-md bg-[#14532D] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[#114525] dark:bg-[#22C55E] dark:text-[#07140C] dark:hover:bg-[#16A34A]"
                        >
                          {t.overview.diagnoseCrop}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenPlannerWithCrop(
                              item.cropId,
                              selectedProvince === "ALL" ? item.provinces[0] : selectedProvince
                            )
                          }
                          className="btn-antigravity rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#1E293B] whitespace-nowrap hover:bg-slate-50 dark:border-[#23332C] dark:bg-[#131E1A] dark:text-slate-200 dark:hover:bg-[#1A2923]"
                        >
                          {t.overview.planNutrition}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Recent Field Assessments */}
        <section className="glass-surface animate-rise-in stagger-6 rounded-xl p-6 lg:col-span-5">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-4 dark:border-[#23332C]">
            <div>
              <h2 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
                {t.overview.recentAssessmentsTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.overview.recentAssessmentsDesc}
              </p>
            </div>
            {records.length > 0 && (
              <button
                type="button"
                onClick={onNavigateHistory}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] whitespace-nowrap hover:underline dark:text-[#22C55E]"
              >
                <span>{t.overview.viewAllHistory}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {recentRecords.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F7F4] text-[#14532D] dark:bg-[#0B1210] dark:text-[#22C55E]">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-medium text-[#1E293B] dark:text-slate-100">
                {t.overview.noRecentScans}
              </p>
              <button
                type="button"
                onClick={() => onStartScanWithCrop("Wheat", "Punjab")}
                className="btn-antigravity mt-4 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#114525] dark:bg-[#22C55E] dark:text-[#07140C] dark:hover:bg-[#16A34A]"
              >
                {t.overview.startFirstScan}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200/60 pt-1 dark:divide-[#23332C]">
              {recentRecords.map((rec) => (
                <li key={rec.id} className="py-3.5 first:pt-3 last:pb-1">
                  <div className="flex items-start gap-3">
                    {rec.imagePreview ? (
                      <img
                        src={rec.imagePreview}
                        alt={rec.diagnosis.diseaseName}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 shrink-0 rounded-lg border border-slate-200/70 object-cover dark:border-[#23332C]"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200/70 bg-[#F4F7F4] text-[#14532D] dark:border-[#23332C] dark:bg-[#0B1210] dark:text-[#22C55E]">
                        <Leaf className="h-5 w-5" aria-hidden="true" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-[#1E293B] dark:text-slate-100">
                          {rec.diagnosis.diseaseName}
                        </p>
                        <SeverityIndicator
                          severity={rec.diagnosis.severity}
                          language={language}
                        />
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                        <span>{getCropLabel(rec.crop, language)}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {rec.district
                            ? `${rec.district}, ${getProvinceShortLabel(rec.province, language)}`
                            : getProvinceShortLabel(rec.province, language)}
                        </span>
                        {rec.isDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-slate-400 dark:text-slate-500">
                              {t.history.demoTag}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="font-mono text-[11px] text-slate-400 tabular-nums dark:text-slate-500">
                          {formatDate(rec.createdAt)} · {rec.diagnosis.confidenceScore}%
                        </span>
                        <button
                          type="button"
                          onClick={() => onViewReport(rec)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] transition-colors hover:text-[#0f3f22] dark:text-[#22C55E] dark:hover:text-[#4ADE80]"
                        >
                          <span>{t.overview.viewReport}</span>
                          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
