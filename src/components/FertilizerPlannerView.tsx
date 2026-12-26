import React, { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CalendarClock,
  Check,
  CloudRain,
  Loader2,
  Printer,
  RotateCcw,
  Sprout,
} from "lucide-react";
import {
  AdvisoryResult,
  CropId,
  GrowthStageId,
  Language,
  ProvinceId,
  SoilTypeId,
} from "../types";
import { TRANSLATIONS } from "../data/i18n";
import {
  CROPS,
  GROWTH_STAGES,
  PROVINCES,
  SOIL_TYPES,
  getCropLabel,
  getProvinceLabel,
  getSoilLabel,
  getStageLabel,
} from "../data/agroData";
import { CostDosageCalculator } from "./CostDosageCalculator";
import { AnimatedMeterBar } from "./AnimatedMeterBar";

interface FertilizerPlannerViewProps {
  language: Language;
  initialProvince: ProvinceId;
  initialCrop: CropId;
  onProvinceChange: (province: ProvinceId) => void;
  onNotify: (type: "success" | "error" | "info", title: string, description?: string) => void;
}

const CHECKLIST_STORAGE_KEY = "kisaansathi_fert_checks_v1";

function loadCheckedMap(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, string[]>;
  } catch {
    return {};
  }
}

export function FertilizerPlannerView({
  language,
  initialProvince,
  initialCrop,
  onProvinceChange,
  onNotify,
}: FertilizerPlannerViewProps) {
  const t = TRANSLATIONS[language];

  const [province, setProvince] = useState<ProvinceId>(initialProvince);
  const [crop, setCrop] = useState<CropId>(initialCrop);
  const [growthStage, setGrowthStage] = useState<GrowthStageId>("Vegetative");
  const [soilType, setSoilType] = useState<SoilTypeId>("Loamy");

  const [isLoading, setIsLoading] = useState(false);
  const [advisory, setAdvisory] = useState<AdvisoryResult | null>(null);
  const [checkedMap, setCheckedMap] = useState<Record<string, string[]>>(loadCheckedMap);

  useEffect(() => {
    setProvince(initialProvince);
    setCrop(initialCrop);
  }, [initialProvince, initialCrop]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedMap]);

  const planKey = `${province}-${crop}-${growthStage}-${soilType}`;
  const checkedIds = useMemo(() => new Set(checkedMap[planKey] ?? []), [checkedMap, planKey]);

  const toggleItem = (itemId: string) => {
    setCheckedMap((prev) => {
      const current = new Set(prev[planKey] ?? []);
      if (current.has(itemId)) {
        current.delete(itemId);
      } else {
        current.add(itemId);
      }
      return { ...prev, [planKey]: Array.from(current) };
    });
  };

  const resetChecklist = () => {
    setCheckedMap((prev) => ({ ...prev, [planKey]: [] }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const provObj = PROVINCES.find((p) => p.id === province) ?? PROVINCES[0];
      const response = await fetch("/api/advisory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          province: provObj.label.en,
          crop,
          growthStage,
          soilType,
          language,
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.advisory) {
        throw new Error(payload.error || "Unable to generate advisory");
      }
      setAdvisory(payload.advisory as AdvisoryResult);
      onNotify("success", t.toasts.advisoryReadyTitle);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to generate advisory.";
      onNotify("error", t.toasts.apiErrorTitle, msg);
    } finally {
      setIsLoading(false);
    }
  };

  const completedCount = advisory
    ? advisory.nutrientChecklist.filter((item) => checkedIds.has(item.id)).length
    : 0;
  const totalChecklist = advisory?.nutrientChecklist.length ?? 0;
  const completionPct =
    totalChecklist > 0 ? Math.round((completedCount / totalChecklist) * 100) : 0;

  const selectClass =
    "mt-1.5 block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 dark:border-[#23332C] dark:bg-[#0B1210] dark:text-slate-100 dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E]/20";

  return (
    <div className="space-y-6">
      <p className="no-print animate-rise-in text-sm text-slate-600 dark:text-slate-300">
        {t.pageSubtitles.planner}
      </p>

      {/* Parameter Selection Bar */}
      <form
        onSubmit={handleGenerate}
        className="no-print glass-surface animate-rise-in stagger-1 rounded-xl p-6"
      >
        <div className="mb-4">
          <h2 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
            {t.planner.controlsTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t.planner.controlsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
          <div>
            <label
              htmlFor="plan-province"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {t.doctor.provinceLabel}
            </label>
            <select
              id="plan-province"
              value={province}
              onChange={(e) => {
                const next = e.target.value as ProvinceId;
                setProvince(next);
                onProvinceChange(next);
              }}
              className={selectClass}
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
              htmlFor="plan-crop"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {t.doctor.cropLabel}
            </label>
            <select
              id="plan-crop"
              value={crop}
              onChange={(e) => setCrop(e.target.value as CropId)}
              className={selectClass}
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
              htmlFor="plan-stage"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {t.doctor.stageLabel}
            </label>
            <select
              id="plan-stage"
              value={growthStage}
              onChange={(e) => setGrowthStage(e.target.value as GrowthStageId)}
              className={selectClass}
            >
              {GROWTH_STAGES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label[language]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="plan-soil"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {t.planner.soilTypeLabel}
            </label>
            <select
              id="plan-soil"
              value={soilType}
              onChange={(e) => setSoilType(e.target.value as SoilTypeId)}
              className={selectClass}
            >
              {SOIL_TYPES.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.label[language]}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-antigravity inline-flex h-[38px] w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 text-xs font-semibold text-white whitespace-nowrap shadow-[0_8px_18px_-6px_rgba(20,83,45,0.45)] hover:bg-[#114525] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:bg-[#22C55E] dark:text-[#07140C] dark:shadow-[0_8px_18px_-6px_rgba(34,197,94,0.45)] dark:hover:bg-[#16A34A] dark:focus-visible:outline-[#22C55E] sm:text-[13px]"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
                <span>{t.planner.generating}</span>
              </>
            ) : (
              <>
                <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.planner.generateAdvisory}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Output Area */}
      {isLoading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200/80 bg-white p-6 dark:border-[#23332C] dark:bg-[#131E1A]"
              >
                <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100 dark:bg-[#23332C]" />
                <div className="mt-4 space-y-2.5">
                  <div className="h-3 w-full animate-pulse rounded bg-slate-100 dark:bg-[#23332C]" />
                  <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-[#23332C]" />
                  <div className="h-3 w-4/5 animate-pulse rounded bg-slate-100 dark:bg-[#23332C]" />
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-6 dark:border-[#23332C] dark:bg-[#131E1A]">
            <div className="h-5 w-1/3 animate-pulse rounded bg-slate-100 dark:bg-[#23332C]" />
            <div className="mt-4 space-y-3">
              {[1, 2, 3, 4].map((row) => (
                <div
                  key={row}
                  className="h-12 w-full animate-pulse rounded-lg bg-slate-100 dark:bg-[#23332C]"
                />
              ))}
            </div>
          </div>
        </div>
      ) : advisory ? (
        <div className="space-y-6">
          {/* Advisory Summary Header */}
          <div className="print-surface glass-surface animate-rise-in rounded-xl p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span>{getProvinceLabel(province, language)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{getCropLabel(crop, language)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{getStageLabel(growthStage, language)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{getSoilLabel(soilType, language)}</span>
                </div>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-[#1E293B] dark:text-slate-100">
                  {advisory.planTitle}
                </h2>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {advisory.seasonContext}
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print btn-antigravity inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] whitespace-nowrap shrink-0 hover:bg-slate-50 dark:border-[#23332C] dark:bg-[#0B1210] dark:text-slate-200 dark:hover:bg-[#1A2923]"
              >
                <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.planner.printPlan}</span>
              </button>
            </div>
          </div>

          {/* 3-Stage Seasonal Timeline */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Stage 1: Immediate Next 7 Days */}
            <section className="print-surface glass-surface glass-lift animate-rise-in stagger-1 flex flex-col rounded-xl p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-[#23332C]">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#14532D] dark:text-[#22C55E]">
                    01
                  </p>
                  <h3 className="mt-0.5 text-sm font-bold text-[#1E293B] dark:text-slate-100">
                    {t.planner.stage1Title}
                  </h3>
                </div>
                <Sprout
                  className="h-4 w-4 text-[#14532D] dark:text-[#22C55E]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                {advisory.immediateNext7Days.headline}
              </p>
              <ul className="mt-3 flex-1 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {advisory.immediateNext7Days.actions.map((act, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14532D] dark:bg-[#22C55E]" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Stage 2: Next 30 Days */}
            <section className="print-surface glass-surface glass-lift animate-rise-in stagger-2 flex flex-col rounded-xl p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-[#23332C]">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#14532D] dark:text-[#22C55E]">
                    02
                  </p>
                  <h3 className="mt-0.5 text-sm font-bold text-[#1E293B] dark:text-slate-100">
                    {t.planner.stage2Title}
                  </h3>
                </div>
                <Calendar
                  className="h-4 w-4 text-[#14532D] dark:text-[#22C55E]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                {advisory.next30Days.headline}
              </p>
              <ul className="mt-3 flex-1 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {advisory.next30Days.actions.map((act, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14532D] dark:bg-[#22C55E]" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Stage 3: Key Weather Watchpoints */}
            <section className="print-surface glass-surface glass-lift animate-rise-in stagger-3 flex flex-col rounded-xl p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-[#23332C]">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#D97706] dark:text-[#FBBF24]">
                    03
                  </p>
                  <h3 className="mt-0.5 text-sm font-bold text-[#1E293B] dark:text-slate-100">
                    {t.planner.stage3Title}
                  </h3>
                </div>
                <CloudRain
                  className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                {advisory.weatherWatchpoints.headline}
              </p>
              <ul className="mt-3 flex-1 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {advisory.weatherWatchpoints.watchpoints.map((wp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706] dark:bg-[#FBBF24]" />
                    <span>{wp}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Per-Acre / Kanal Fertilizer Quantity & Cost Estimator */}
          <CostDosageCalculator
            mode="fertilizer"
            language={language}
            checklist={advisory.nutrientChecklist}
          />

          {/* Interactive NPK & Micronutrient Checklist */}
          <section className="print-surface glass-surface animate-rise-in stagger-4 rounded-xl p-6">
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#23332C]">
              <div>
                <h3 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
                  {t.planner.checklistTitle}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.planner.checklistDesc}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#14532D] tabular-nums dark:text-[#22C55E]">
                    {completedCount}/{totalChecklist}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.planner.completedCount}
                  </span>
                </div>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="no-print inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50 dark:border-[#23332C] dark:text-slate-300 dark:hover:bg-[#0B1210]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>{t.planner.resetChecklist}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Completion Bar */}
            <div className="no-print mt-4">
              <AnimatedMeterBar
                percentage={completionPct}
                heightClassName="h-1.5"
                barClassName="bg-[#14532D] dark:bg-[#22C55E]"
                trackClassName="bg-slate-200/75 dark:bg-[#0B1210]"
              />
            </div>

            <div className="mt-4 divide-y divide-slate-100 dark:divide-[#23332C]">
              {advisory.nutrientChecklist.map((item) => {
                const isChecked = checkedIds.has(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-start gap-3.5 py-4 transition-colors first:pt-2 last:pb-1 ${
                      isChecked ? "opacity-70" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleItem(item.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isChecked
                          ? "border-[#14532D] bg-[#14532D] text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-[#07140C]"
                          : "border-slate-300 bg-white hover:border-[#14532D] dark:border-[#23332C] dark:bg-[#0B1210] dark:hover:border-[#22C55E]"
                      }`}
                    >
                      {isChecked && <Check className="h-3.5 w-3.5" />}
                    </span>

                    <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-12 sm:items-start">
                      <div className="sm:col-span-4">
                        <p
                          className={`text-sm font-semibold text-[#1E293B] dark:text-slate-100 ${
                            isChecked ? "line-through" : ""
                          }`}
                        >
                          {item.nutrientName}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {item.purpose}
                        </p>
                      </div>

                      <div className="sm:col-span-3">
                        <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                          {t.planner.dosageLabel}
                        </p>
                        <p className="mt-0.5 font-mono text-xs font-semibold text-[#14532D] tabular-nums dark:text-[#22C55E]">
                          {item.dosagePerAcre}
                        </p>
                      </div>

                      <div className="sm:col-span-5">
                        <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                          {t.planner.timingLabel}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {item.timingAndMethod}
                        </p>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        <div className="glass-surface animate-rise-in stagger-2 rounded-xl p-10 text-center">
          <div className="animate-float-idle mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F7F4] text-[#14532D] shadow-xs dark:bg-[#0B1210] dark:text-[#22C55E]">
            <CalendarClock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-[#1E293B] dark:text-slate-100">
            {t.planner.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.planner.emptyDesc}
          </p>
        </div>
      )}
    </div>
  );
}
