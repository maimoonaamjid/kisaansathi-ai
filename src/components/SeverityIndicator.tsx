import { AlertOctagon, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { Language, Severity } from "../types";
import { TRANSLATIONS } from "../data/i18n";

interface SeverityIndicatorProps {
  severity: Severity;
  language: Language;
  size?: "sm" | "md";
}

export function SeverityIndicator({
  severity,
  language,
  size = "sm",
}: SeverityIndicatorProps) {
  const label = TRANSLATIONS[language].severity[severity];

  const config: Record<
    Severity,
    { text: string; bg: string; border: string; Icon: typeof CheckCircle2 }
  > = {
    Low: {
      text: "text-[#14532D] dark:text-[#4ADE80]",
      bg: "bg-[#14532D]/8 dark:bg-[#22C55E]/12",
      border: "border-[#14532D]/20 dark:border-[#22C55E]/30",
      Icon: CheckCircle2,
    },
    Medium: {
      text: "text-[#B45309] dark:text-[#FBBF24]",
      bg: "bg-[#D97706]/10 dark:bg-[#F59E0B]/12",
      border: "border-[#D97706]/25 dark:border-[#F59E0B]/30",
      Icon: Info,
    },
    High: {
      text: "text-[#DC2626] dark:text-[#F87171]",
      bg: "bg-[#DC2626]/8 dark:bg-[#EF4444]/12",
      border: "border-[#DC2626]/25 dark:border-[#EF4444]/30",
      Icon: AlertTriangle,
    },
    Critical: {
      text: "text-[#991B1B] dark:text-[#FCA5A5]",
      bg: "bg-[#DC2626]/14 dark:bg-[#EF4444]/20",
      border: "border-[#DC2626]/40 dark:border-[#EF4444]/45",
      Icon: AlertOctagon,
    },
  };

  const { text, bg, border, Icon } = config[severity];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-medium whitespace-nowrap shrink-0 ${text} ${bg} ${border} ${
        size === "md" ? "px-2.5 py-1 text-xs" : "px-2 py-0.5 text-[11px]"
      }`}
    >
      <Icon className={size === "md" ? "h-3.5 w-3.5 shrink-0" : "h-3 w-3 shrink-0"} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
