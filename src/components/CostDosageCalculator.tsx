import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import {
  LandUnit,
  Language,
  NutrientChecklistItem,
  Severity,
} from "../types";
import { TRANSLATIONS } from "../data/i18n";

interface CostDosageCalculatorProps {
  mode: "treatment" | "fertilizer";
  language: Language;
  severity?: Severity;
  chemicalNeeded?: boolean;
  checklist?: NutrientChecklistItem[];
}

function formatPkr(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString("en-PK")}`;
}

function parseBagsFromDosage(text: string): number {
  const lower = text.toLowerCase();
  const bagMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:-\s*(\d+(?:\.\d+)?))?\s*bag/);
  if (bagMatch) {
    const first = parseFloat(bagMatch[1]);
    const second = bagMatch[2] ? parseFloat(bagMatch[2]) : first;
    return (first + second) / 2;
  }
  const kgMatch = lower.match(/(\d+(?:\.\d+)?)\s*kg/);
  if (kgMatch) {
    const kg = parseFloat(kgMatch[1]);
    if (kg >= 20) return kg / 50;
  }
  return 0.75;
}

export function CostDosageCalculator({
  mode,
  language,
  severity = "Medium",
  chemicalNeeded = true,
  checklist = [],
}: CostDosageCalculatorProps) {
  const t = TRANSLATIONS[language];
  const [landValue, setLandValue] = useState<string>("2");
  const [unit, setUnit] = useState<LandUnit>("acres");

  const numericSize = Math.max(0.1, parseFloat(landValue) || 0);
  const acres = unit === "acres" ? numericSize : numericSize / 8;

  const estimate = useMemo(() => {
    if (mode === "treatment") {
      const sprayLiters = Math.round(acres * 100);
      const activeMlPerAcre = chemicalNeeded
        ? severity === "Critical" || severity === "High"
          ? 250
          : 200
        : 300;
      const totalMl = Math.round(acres * activeMlPerAcre);
      const quantityText =
        totalMl >= 1000
          ? `${(totalMl / 1000).toFixed(2)} L active · ${sprayLiters} L water`
          : `${totalMl} ml active · ${sprayLiters} L water`;

      let minRate = 900;
      let maxRate = 1500;
      if (chemicalNeeded) {
        if (severity === "High" || severity === "Critical") {
          minRate = 2900;
          maxRate = 4600;
        } else {
          minRate = 2100;
          maxRate = 3200;
        }
      }

      return {
        quantity: quantityText,
        costRange: `${formatPkr(acres * minRate)} – ${formatPkr(acres * maxRate)}`,
      };
    }

    // Fertilizer mode: inspect checklist for realistic Pakistani bag/pack pricing
    let totalBags = 0;
    let microPacks = 0;
    let totalPkrPerAcre = 0;

    if (checklist.length === 0) {
      totalBags = 2.0;
      microPacks = 1;
      totalPkrPerAcre = 16500;
    } else {
      for (const item of checklist) {
        const name = item.nutrientName.toLowerCase();
        const bags = parseBagsFromDosage(item.dosagePerAcre);
        if (name.includes("dap") || name.includes("phosph")) {
          totalBags += bags;
          totalPkrPerAcre += bags * 12000;
        } else if (name.includes("sop") || name.includes("mop") || name.includes("potash")) {
          totalBags += Math.min(bags, 1.5);
          totalPkrPerAcre += Math.min(bags, 1.5) * 14500;
        } else if (name.includes("urea") || name.includes("nitrogen") || name.includes("nitro")) {
          totalBags += bags;
          totalPkrPerAcre += bags * 4600;
        } else if (name.includes("can") || name.includes("np") || name.includes("calcium")) {
          totalBags += bags;
          totalPkrPerAcre += bags * 6200;
        } else {
          microPacks += 1;
          totalPkrPerAcre += 1700;
        }
      }
    }

    const scaledBags = (totalBags * acres).toFixed(1);
    const scaledPacks = Math.max(1, Math.round(microPacks * acres));
    const quantityText =
      microPacks > 0
        ? `${scaledBags} bags (50kg) · ${scaledPacks} micro packs`
        : `${scaledBags} bags (50kg)`;

    const minTotal = totalPkrPerAcre * acres * 0.92;
    const maxTotal = totalPkrPerAcre * acres * 1.1;

    return {
      quantity: quantityText,
      costRange: `${formatPkr(minTotal)} – ${formatPkr(maxTotal)}`,
    };
  }, [mode, acres, severity, chemicalNeeded, checklist]);

  return (
    <div className="no-print rounded-lg border border-slate-200/80 bg-[#F4F7F4]/75 p-4 dark:border-[#23332C] dark:bg-[#0B1210]/70">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Calculator
            className="h-4 w-4 shrink-0 text-[#14532D] dark:text-[#22C55E]"
            aria-hidden="true"
          />
          <h4 className="text-xs font-semibold text-[#1E293B] dark:text-slate-100">
            {mode === "treatment" ? t.calculator.titleTreatment : t.calculator.titleFertilizer}
          </h4>
        </div>

        {/* Land Size Input + Acres/Kanals Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t.calculator.landSizeLabel}
          </label>
          <input
            type="number"
            min="0.25"
            max="5000"
            step="0.5"
            value={landValue}
            onChange={(e) => setLandValue(e.target.value)}
            aria-label={t.calculator.landSizeLabel}
            className="w-20 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#1E293B] tabular-nums focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 dark:border-[#23332C] dark:bg-[#131E1A] dark:text-slate-100 dark:focus:border-[#22C55E]"
          />
          <div
            role="group"
            aria-label="Land unit"
            className="flex items-center rounded-md border border-slate-200 bg-white p-0.5 dark:border-[#23332C] dark:bg-[#131E1A]"
          >
            <button
              type="button"
              onClick={() => setUnit("acres")}
              className={`rounded px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                unit === "acres"
                  ? "bg-[#14532D] text-white dark:bg-[#22C55E] dark:text-[#07140C]"
                  : "text-slate-600 hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {t.calculator.acres}
            </button>
            <button
              type="button"
              onClick={() => setUnit("kanals")}
              className={`rounded px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                unit === "kanals"
                  ? "bg-[#14532D] text-white dark:bg-[#22C55E] dark:text-[#07140C]"
                  : "text-slate-600 hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {t.calculator.kanals}
            </button>
          </div>
        </div>
      </div>

      {/* Computed Output Strip */}
      <div className="mt-3.5 grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-3 sm:grid-cols-3 dark:border-[#23332C]">
        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t.calculator.convertedPrefix}
          </p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-[#1E293B] tabular-nums dark:text-slate-100">
            {acres.toFixed(2)} {t.calculator.acres} ({(acres * 8).toFixed(1)} {t.calculator.kanals})
          </p>
        </div>

        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t.calculator.estQuantityLabel}
          </p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-[#1E293B] tabular-nums dark:text-slate-100">
            {estimate.quantity}
          </p>
        </div>

        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t.calculator.estCostLabel}
          </p>
          <p className="mt-0.5 font-mono text-xs font-bold text-[#14532D] tabular-nums dark:text-[#22C55E]">
            {estimate.costRange}
          </p>
        </div>
      </div>

      <p className="mt-2.5 text-[11px] text-slate-400 dark:text-slate-500">
        {t.calculator.disclaimer}
      </p>
    </div>
  );
}
