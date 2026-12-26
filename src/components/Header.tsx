import { Moon, Plus, Sun, Wifi, WifiOff } from "lucide-react";
import { Language, NavView, ProvinceId, Theme } from "../types";
import { TRANSLATIONS } from "../data/i18n";
import { getProvinceShortLabel } from "../data/agroData";

interface HeaderProps {
  activeView: NavView;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  activeProvince: ProvinceId;
  isOnline: boolean;
  onNewScan: () => void;
}

const LANGUAGE_OPTIONS: { id: Language; label: string }[] = [
  { id: "en", label: "English" },
  { id: "roman_ur", label: "Roman Urdu" },
  { id: "ur", label: "اردو" },
];

export function Header({
  activeView,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  activeProvince,
  isOnline,
  onNewScan,
}: HeaderProps) {
  const t = TRANSLATIONS[language];
  const isDark = theme === "dark";

  return (
    <header className="no-print glass-chrome sticky top-0 z-20 border-b border-emerald-950/[0.08] dark:border-[#22C55E]/[0.14]">
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:min-h-16 lg:flex-nowrap lg:px-8 lg:py-2.5">
        {/* Left: Page Title & Mobile Brand + Region/Season + Live Connectivity */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="animate-float-idle flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14532D] text-white shadow-[0_6px_14px_-4px_rgba(20,83,45,0.45)] dark:bg-[#22C55E] dark:text-[#07140C] dark:shadow-[0_0_18px_-3px_rgba(34,197,94,0.5)] lg:hidden">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21V10" />
              <path d="M12 14C7.5 14 5 10.8 5 6.2c4.3 0 7 2.4 7 7.8Z" />
              <path d="M12 11c4.5 0 7-2.9 7-7.2-4.2 0-7 2.2-7 7.2Z" />
            </svg>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
            <h1 className="truncate text-base font-bold tracking-tight text-[#1E293B] dark:text-slate-100 sm:text-lg">
              {t.pageTitles[activeView]}
            </h1>
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-slate-200 dark:bg-[#23332C] xl:inline-block"
            />
            <span className="hidden items-center gap-1.5 rounded-full border border-[#14532D]/15 bg-[#F4F7F4]/80 px-3 py-1 text-xs font-medium text-[#14532D] whitespace-nowrap dark:border-[#22C55E]/20 dark:bg-[#0B1210]/70 dark:text-[#22C55E] xl:inline-flex">
              <span>
                {t.regionSeasonPrefix}: {getProvinceShortLabel(activeProvince, language)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.currentSeason}</span>
            </span>

            {/* Live Connectivity Status Pill */}
            <span
              role="status"
              aria-live="polite"
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 ${
                isOnline
                  ? "border-[#14532D]/20 bg-[#14532D]/8 text-[#14532D] dark:border-[#22C55E]/30 dark:bg-[#22C55E]/12 dark:text-[#4ADE80]"
                  : "border-[#D97706]/35 bg-[#D97706]/12 text-[#B45309] dark:border-[#F59E0B]/40 dark:bg-[#F59E0B]/15 dark:text-[#FBBF24]"
              }`}
            >
              {isOnline ? (
                <>
                  <span className="relative flex h-1.5 w-1.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#14532D] opacity-60 dark:bg-[#22C55E]" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#14532D] dark:bg-[#22C55E]" />
                  </span>
                  <Wifi className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{t.statusOnline}</span>
                </>
              ) : (
                <>
                  <WifiOff className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{t.statusOffline}</span>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Right: Language Switcher, Dark Mode Toggle & New Scan CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-lg border border-slate-200/90 bg-[#F4F7F4]/80 p-0.5 dark:border-[#23332C] dark:bg-[#0B1210]/75"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onLanguageChange(opt.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                    active
                      ? "bg-white text-[#14532D] shadow-xs dark:bg-[#131E1A] dark:text-[#22C55E]"
                      : "text-slate-600 hover:text-[#1E293B] dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Sun / Moon Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.themeToLight : t.themeToDark}
            title={isDark ? t.themeToLight : t.themeToDark}
            className="btn-antigravity inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-white/80 text-slate-600 hover:border-[#14532D]/30 hover:bg-white hover:text-[#14532D] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:border-[#23332C] dark:bg-[#0B1210]/75 dark:text-slate-300 dark:hover:border-[#22C55E]/40 dark:hover:text-[#22C55E]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onNewScan}
            className="btn-antigravity inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_18px_-6px_rgba(20,83,45,0.45)] hover:bg-[#114525] hover:shadow-[0_12px_24px_-6px_rgba(20,83,45,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:bg-[#22C55E] dark:text-[#07140C] dark:shadow-[0_8px_20px_-6px_rgba(34,197,94,0.45)] dark:hover:bg-[#16A34A] dark:focus-visible:outline-[#22C55E] sm:px-4 sm:text-[13px]"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.newScan}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
