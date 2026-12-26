import { useEffect } from "react";
import { X } from "lucide-react";
import { Language, ScanRecord } from "../types";
import { TRANSLATIONS } from "../data/i18n";
import { DiagnosticReportCard } from "./DiagnosticReportCard";

interface ReportDetailModalProps {
  record: ScanRecord | null;
  language: Language;
  isOnline: boolean;
  onClose: () => void;
}

export function ReportDetailModal({
  record,
  language,
  isOnline,
  onClose,
}: ReportDetailModalProps) {
  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (!record) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [record, onClose]);

  if (!record) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.history.modalTitle}
      className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-slate-900/45 p-4 backdrop-blur-sm sm:p-6 md:py-10 dark:bg-black/65 print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="glass-surface animate-rise-in w-full max-w-3xl rounded-2xl p-2 shadow-2xl print:max-w-none print:border-0 print:bg-white print:p-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between px-4 py-2.5">
          <h2 className="text-sm font-semibold text-[#1E293B] dark:text-slate-100">
            {t.history.modalTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.history.closeModal}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-white hover:text-[#1E293B] dark:text-slate-300 dark:hover:bg-[#131E1A] dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{t.history.closeModal}</span>
          </button>
        </div>

        <DiagnosticReportCard
          diagnosis={record.diagnosis}
          language={language}
          province={record.province}
          district={record.district}
          crop={record.crop}
          growthStage={record.growthStage}
          imagePreview={record.imagePreview}
          symptoms={record.symptoms}
          createdAt={record.createdAt}
          isDemo={record.isDemo}
          showSpecimenPhoto={true}
          isOnline={isOnline}
        />
      </div>
    </div>
  );
}
