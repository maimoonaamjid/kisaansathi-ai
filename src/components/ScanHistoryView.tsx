import { useMemo, useState } from "react";
import {
  ClipboardList,
  Download,
  Eye,
  Leaf,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import {
  Language,
  ProvinceId,
  ScanRecord,
} from "../types";
import { TRANSLATIONS } from "../data/i18n";
import {
  PROVINCES,
  getCropLabel,
  getProvinceShortLabel,
  getStageLabel,
} from "../data/agroData";
import { SeverityIndicator } from "./SeverityIndicator";

interface ScanHistoryViewProps {
  records: ScanRecord[];
  language: Language;
  onViewReport: (record: ScanRecord) => void;
  onDeleteRecord: (id: string) => void;
  onClearDemoData: () => void;
  onRestoreDemoData: () => void;
  onStartNewScan: () => void;
  onNotify: (type: "success" | "error" | "info", title: string, description?: string) => void;
}

type SeverityFilter = "ALL" | "Low" | "Medium" | "High";

function escapeCsvCell(value: string | number | boolean | undefined): string {
  const str = String(value ?? "").replace(/\r?\n/g, " ");
  if (/[",]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function ScanHistoryView({
  records,
  language,
  onViewReport,
  onDeleteRecord,
  onClearDemoData,
  onRestoreDemoData,
  onStartNewScan,
  onNotify,
}: ScanHistoryViewProps) {
  const t = TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("ALL");
  const [regionFilter, setRegionFilter] = useState<ProvinceId | "ALL">("ALL");

  const hasDemoRecords = records.some((r) => r.isDemo);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (regionFilter !== "ALL" && rec.province !== regionFilter) {
        return false;
      }
      if (severityFilter !== "ALL") {
        if (severityFilter === "High") {
          if (rec.diagnosis.severity !== "High" && rec.diagnosis.severity !== "Critical") {
            return false;
          }
        } else if (rec.diagnosis.severity !== severityFilter) {
          return false;
        }
      }
      if (!q) return true;
      const searchable = [
        rec.diagnosis.diseaseName,
        rec.diagnosis.scientificName,
        rec.crop,
        getCropLabel(rec.crop, language),
        rec.province,
        rec.district,
        rec.symptoms,
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [records, searchQuery, severityFilter, regionFilter, language]);

  const handleExportCsv = () => {
    if (filteredRecords.length === 0) return;

    const headers = [
      "Date",
      "Province",
      "District",
      "Crop",
      "Growth Stage",
      "Primary Diagnosis",
      "Scientific Name",
      "Severity",
      "Confidence (%)",
      "Recovery Window",
      "Record Type",
      "Observed Symptoms",
      "Executive Summary",
    ];

    const rows = filteredRecords.map((rec) => [
      new Date(rec.createdAt).toISOString().split("T")[0],
      rec.province,
      rec.district || "",
      rec.crop,
      rec.growthStage,
      rec.diagnosis.diseaseName,
      rec.diagnosis.scientificName || "",
      rec.diagnosis.severity,
      rec.diagnosis.confidenceScore,
      rec.diagnosis.estimatedRecoveryWindow,
      rec.isDemo ? "Demo" : "Field Scan",
      rec.symptoms || "",
      rec.diagnosis.executiveSummary || "",
    ]);

    const csvLines = [
      headers.map(escapeCsvCell).join(","),
      ...rows.map((r) => r.map(escapeCsvCell).join(",")),
    ];

    // Prepend UTF-8 BOM so Excel displays Urdu/Unicode text cleanly
    const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const today = new Date().toISOString().split("T")[0];
    link.href = url;
    link.download = `kisaansathi-scan-history-${today}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onNotify("success", t.toasts.csvExportedTitle, t.toasts.csvExportedDesc);
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(language === "ur" ? "ur-PK" : "en-PK", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  const severityButtons: { id: SeverityFilter; label: string }[] = [
    { id: "ALL", label: t.history.filterSeverityAll },
    { id: "Low", label: t.severity.Low },
    { id: "Medium", label: t.severity.Medium },
    { id: "High", label: t.severity.High },
  ];

  return (
    <div className="space-y-5">
      <div className="animate-rise-in flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t.pageSubtitles.history}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {/* Export Filtered Records to CSV */}
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredRecords.length === 0}
            className="btn-antigravity inline-flex items-center gap-1.5 rounded-lg border border-[#14532D]/25 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#14532D] whitespace-nowrap hover:bg-white disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#22C55E]/35 dark:bg-[#131E1A]/85 dark:text-[#22C55E] dark:hover:bg-[#1A2923]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.history.exportCsv}</span>
          </button>

          {hasDemoRecords ? (
            <button
              type="button"
              onClick={onClearDemoData}
              className="btn-antigravity inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/85 px-3 py-1.5 text-xs font-medium text-slate-600 whitespace-nowrap hover:border-red-200 hover:bg-red-50 hover:text-[#DC2626] dark:border-[#23332C] dark:bg-[#131E1A]/85 dark:text-slate-300 dark:hover:border-red-500/40 dark:hover:bg-red-950/40 dark:hover:text-[#F87171]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.history.clearDemoData}</span>
            </button>
          ) : records.length === 0 ? (
            <button
              type="button"
              onClick={onRestoreDemoData}
              className="btn-antigravity inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/85 px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-white dark:border-[#23332C] dark:bg-[#131E1A]/85 dark:text-slate-200 dark:hover:bg-[#1A2923]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.history.restoreDemoData}</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="glass-surface animate-rise-in stagger-1 rounded-xl p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 lg:max-w-sm">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.history.searchPlaceholder}
              className="w-full rounded-lg border border-slate-200 bg-[#F4F7F4]/50 py-2 ps-9 pe-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#14532D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 dark:border-[#23332C] dark:bg-[#0B1210] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#22C55E] dark:focus:ring-[#22C55E]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Severity Segmented Filter */}
            <div
              role="group"
              aria-label="Filter by severity"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F7F4] p-1 dark:bg-[#0B1210]"
            >
              {severityButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSeverityFilter(btn.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    severityFilter === btn.id
                      ? "bg-white text-[#14532D] shadow-xs dark:bg-[#131E1A] dark:text-[#22C55E]"
                      : "text-slate-600 hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Region Dropdown Filter */}
            <select
              aria-label="Filter by region"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value as ProvinceId | "ALL")}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#1E293B] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 dark:border-[#23332C] dark:bg-[#0B1210] dark:text-slate-100 dark:focus:border-[#22C55E]"
            >
              <option value="ALL">{t.history.filterRegionAll}</option>
              {PROVINCES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label[language]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Records Table / Empty States */}
      {records.length === 0 ? (
        <div className="glass-surface animate-rise-in stagger-2 rounded-xl p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F7F4] text-[#14532D] dark:bg-[#0B1210] dark:text-[#22C55E]">
            <ClipboardList className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-[#1E293B] dark:text-slate-100">
            {t.history.emptyTitle}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-300">
            {t.history.emptyDesc}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onStartNewScan}
              className="btn-antigravity rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#114525] dark:bg-[#22C55E] dark:text-[#07140C] dark:hover:bg-[#16A34A]"
            >
              {t.overview.startFirstScan}
            </button>
            <button
              type="button"
              onClick={onRestoreDemoData}
              className="btn-antigravity rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 dark:border-[#23332C] dark:bg-[#0B1210] dark:text-slate-200 dark:hover:bg-[#1A2923]"
            >
              {t.history.restoreDemoData}
            </button>
          </div>
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="glass-surface animate-rise-in stagger-2 rounded-xl p-10 text-center">
          <h3 className="text-base font-semibold text-[#1E293B] dark:text-slate-100">
            {t.history.noMatchTitle}
          </h3>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            {t.history.noMatchDesc}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSeverityFilter("ALL");
              setRegionFilter("ALL");
            }}
            className="btn-antigravity mt-4 rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#F4F7F4] dark:border-[#23332C] dark:text-[#22C55E] dark:hover:bg-[#0B1210]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="glass-surface animate-rise-in stagger-2 overflow-hidden rounded-xl">
          {/* Desktop Data Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-start">
              <thead>
                <tr className="border-b border-slate-200/80 bg-[#F4F7F4]/70 text-xs font-semibold text-slate-500 dark:border-[#23332C] dark:bg-[#0B1210]/70 dark:text-slate-400">
                  <th className="px-5 py-3.5 text-start">{t.history.colDate}</th>
                  <th className="px-5 py-3.5 text-start">{t.history.colCropRegion}</th>
                  <th className="px-5 py-3.5 text-start">{t.history.colDiagnosis}</th>
                  <th className="px-5 py-3.5 text-end">{t.history.colConfidence}</th>
                  <th className="px-5 py-3.5 text-start">{t.history.colSeverity}</th>
                  <th className="px-5 py-3.5 text-end">{t.history.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm dark:divide-[#23332C]">
                {filteredRecords.map((rec) => (
                  <tr
                    key={rec.id}
                    onClick={() => onViewReport(rec)}
                    className="cursor-pointer transition-colors hover:bg-[#F4F7F4]/60 dark:hover:bg-[#0B1210]/60"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums dark:text-slate-400">
                      {formatDate(rec.createdAt)}
                    </td>

                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {rec.imagePreview ? (
                          <img
                            src={rec.imagePreview}
                            alt={rec.diagnosis.diseaseName}
                            referrerPolicy="no-referrer"
                            className="h-9 w-9 shrink-0 rounded-md border border-slate-200/70 object-cover dark:border-[#23332C]"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F4F7F4] text-[#14532D] dark:bg-[#0B1210] dark:text-[#22C55E]">
                            <Leaf className="h-4 w-4" aria-hidden="true" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#1E293B] dark:text-slate-100">
                            {getCropLabel(rec.crop, language)}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {rec.district
                              ? `${rec.district}, ${getProvinceShortLabel(rec.province, language)}`
                              : getProvinceShortLabel(rec.province, language)}{" "}
                            · {getStageLabel(rec.growthStage, language)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#1E293B] dark:text-slate-100">
                          {rec.diagnosis.diseaseName}
                        </span>
                        {rec.isDemo && (
                          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                            · {t.history.demoTag}
                          </span>
                        )}
                      </div>
                      {rec.diagnosis.scientificName && (
                        <p className="text-xs italic text-slate-400 dark:text-slate-500">
                          {rec.diagnosis.scientificName}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-3.5 text-end font-mono text-xs font-semibold text-[#1E293B] tabular-nums dark:text-slate-100">
                      {rec.diagnosis.confidenceScore}%
                    </td>

                    <td className="px-5 py-3.5">
                      <SeverityIndicator
                        severity={rec.diagnosis.severity}
                        language={language}
                      />
                    </td>

                    <td
                      className="px-5 py-3.5 text-end"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onViewReport(rec)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#14532D] transition-colors hover:bg-[#F4F7F4] dark:border-[#23332C] dark:bg-[#0B1210] dark:text-[#22C55E] dark:hover:bg-[#1A2923]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.history.viewReport}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRecord(rec.id)}
                          aria-label={`${t.history.deleteRecord} ${rec.diagnosis.diseaseName}`}
                          className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-[#DC2626] dark:text-slate-500 dark:hover:bg-red-950/40 dark:hover:text-[#F87171]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked List */}
          <div className="divide-y divide-slate-100 md:hidden dark:divide-[#23332C]">
            {filteredRecords.map((rec) => (
              <div
                key={rec.id}
                onClick={() => onViewReport(rec)}
                className="cursor-pointer p-4 transition-colors hover:bg-[#F4F7F4]/60 dark:hover:bg-[#0B1210]/60"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#1E293B] dark:text-slate-100">
                      {rec.diagnosis.diseaseName}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {getCropLabel(rec.crop, language)} ·{" "}
                      {rec.district
                        ? `${rec.district}, ${getProvinceShortLabel(rec.province, language)}`
                        : getProvinceShortLabel(rec.province, language)}
                      {rec.isDemo ? ` · ${t.history.demoTag}` : ""}
                    </p>
                  </div>
                  <SeverityIndicator
                    severity={rec.diagnosis.severity}
                    language={language}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums dark:text-slate-500">
                    {formatDate(rec.createdAt)} · {rec.diagnosis.confidenceScore}%
                  </span>
                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => onViewReport(rec)}
                      className="text-xs font-semibold text-[#14532D] dark:text-[#22C55E]"
                    >
                      {t.history.viewReport}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRecord(rec.id)}
                      aria-label={t.history.deleteRecord}
                      className="rounded p-1 text-slate-400 hover:text-[#DC2626] dark:text-slate-500 dark:hover:text-[#F87171]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Table Count Footer */}
          <div className="flex items-center justify-between border-t border-slate-100 bg-[#F4F7F4]/40 px-5 py-3 text-xs text-slate-500 dark:border-[#23332C] dark:bg-[#0B1210]/50 dark:text-slate-400">
            <span className="font-mono tabular-nums">
              {filteredRecords.length} / {records.length} {t.history.recordsCount}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
