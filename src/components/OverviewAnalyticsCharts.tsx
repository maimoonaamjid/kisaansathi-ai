import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { CropId, Language, ScanRecord, Severity, Theme } from "../types";
import { TRANSLATIONS } from "../data/i18n";
import { getCropLabel } from "../data/agroData";

interface OverviewAnalyticsChartsProps {
  records: ScanRecord[];
  language: Language;
  theme: Theme;
}

const SEVERITY_ORDER: Severity[] = ["Low", "Medium", "High", "Critical"];

const LIGHT_SEVERITY_COLORS: Record<Severity, string> = {
  Low: "#14532D",
  Medium: "#D97706",
  High: "#DC2626",
  Critical: "#991B1B",
};

const DARK_SEVERITY_COLORS: Record<Severity, string> = {
  Low: "#22C55E",
  Medium: "#F59E0B",
  High: "#EF4444",
  Critical: "#F87171",
};

const LIGHT_CROP_SHADES = ["#14532D", "#1E6B3C", "#2B824D", "#4A9A68", "#74B48B"];
const DARK_CROP_SHADES = ["#22C55E", "#16A34A", "#15803D", "#4ADE80", "#86EFAC"];

interface ChartDatum {
  name: string;
  count: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: ChartDatum; value: number }>;
  unit: string;
}

function ChartTooltip({ active, payload, unit }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-md shadow-slate-900/8 dark:border-[#23332C] dark:bg-[#131E1A] dark:shadow-black/40">
      <p className="font-semibold text-[#1E293B] dark:text-slate-100">{item.name}</p>
      <p className="mt-0.5 font-mono text-slate-600 tabular-nums dark:text-slate-300">
        {item.count} {unit}
      </p>
    </div>
  );
}

export function OverviewAnalyticsCharts({
  records,
  language,
  theme,
}: OverviewAnalyticsChartsProps) {
  const t = TRANSLATIONS[language];
  const isDark = theme === "dark";

  const severityPalette = isDark ? DARK_SEVERITY_COLORS : LIGHT_SEVERITY_COLORS;
  const cropPalette = isDark ? DARK_CROP_SHADES : LIGHT_CROP_SHADES;
  const gridStroke = isDark ? "#23332C" : "#E2E8F0";
  const axisTickColor = isDark ? "#CBD5E1" : "#475569";
  const mutedTickColor = isDark ? "#94A3B8" : "#94A3B8";
  const cursorFill = isDark ? "rgba(34, 197, 94, 0.08)" : "#F4F7F4";

  const severityData: ChartDatum[] = useMemo(() => {
    const counts: Record<Severity, number> = {
      Low: 0,
      Medium: 0,
      High: 0,
      Critical: 0,
    };
    for (const rec of records) {
      counts[rec.diagnosis.severity] = (counts[rec.diagnosis.severity] || 0) + 1;
    }
    return SEVERITY_ORDER.map((sev) => ({
      name: t.severity[sev],
      count: counts[sev],
      color: severityPalette[sev],
    }));
  }, [records, t.severity, severityPalette]);

  const cropData: ChartDatum[] = useMemo(() => {
    const counts = new Map<CropId, number>();
    for (const rec of records) {
      counts.set(rec.crop, (counts.get(rec.crop) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([cropId, count], idx) => {
        const fullLabel = getCropLabel(cropId, language);
        const shortName = fullLabel.includes("(")
          ? fullLabel.split("(")[0].trim()
          : fullLabel;
        return {
          name: shortName,
          count,
          color: cropPalette[idx % cropPalette.length],
        };
      });
  }, [records, language, cropPalette]);

  const hasData = records.length > 0;

  return (
    <section
      aria-label="Field Scan Analytics"
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      {/* Chart 1: Scans by Severity */}
      <div className="glass-surface glass-lift animate-rise-in stagger-4 rounded-xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-3.5 dark:border-[#23332C]">
          <div>
            <h2 className="text-sm font-semibold text-[#1E293B] dark:text-slate-100">
              {t.overview.scansBySeverity}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.overview.scansBySeverityDesc}
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-slate-400 tabular-nums dark:text-slate-400">
            {records.length} {t.overview.scansUnit}
          </span>
        </div>

        {hasData ? (
          <div className="mt-4 h-48 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={severityData}
                margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                barCategoryGap="28%"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={gridStroke}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: axisTickColor, fontSize: 11, fontWeight: 500 }}
                  dy={6}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: mutedTickColor, fontSize: 11 }}
                  width={34}
                />
                <Tooltip
                  cursor={{ fill: cursorFill }}
                  content={<ChartTooltip unit={t.overview.scansUnit} />}
                />
                <Bar dataKey="count" radius={[5, 5, 0, 0]} maxBarSize={42}>
                  {severityData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <BarChart3 className="h-5 w-5 text-slate-300 dark:text-slate-600" aria-hidden="true" />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{t.overview.noChartData}</p>
          </div>
        )}
      </div>

      {/* Chart 2: Top Crops Monitored */}
      <div className="glass-surface glass-lift animate-rise-in stagger-5 rounded-xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-3.5 dark:border-[#23332C]">
          <div>
            <h2 className="text-sm font-semibold text-[#1E293B] dark:text-slate-100">
              {t.overview.topCropsMonitored}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.overview.topCropsMonitoredDesc}
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-slate-400 tabular-nums dark:text-slate-400">
            {cropData.length}
          </span>
        </div>

        {hasData ? (
          <div className="mt-4 h-48 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={cropData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 4, bottom: 0 }}
                barCategoryGap="24%"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke={gridStroke}
                />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: mutedTickColor, fontSize: 11 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  width={84}
                  tick={{ fill: axisTickColor, fontSize: 11, fontWeight: 500 }}
                />
                <Tooltip
                  cursor={{ fill: cursorFill }}
                  content={<ChartTooltip unit={t.overview.scansUnit} />}
                />
                <Bar dataKey="count" radius={[0, 5, 5, 0]} maxBarSize={24}>
                  {cropData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <BarChart3 className="h-5 w-5 text-slate-300 dark:text-slate-600" aria-hidden="true" />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{t.overview.noChartData}</p>
          </div>
        )}
      </div>
    </section>
  );
}
