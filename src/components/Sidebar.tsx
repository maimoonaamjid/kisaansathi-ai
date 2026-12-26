import {
  CalendarClock,
  ClipboardList,
  LayoutDashboard,
  ScanSearch,
} from "lucide-react";
import { Language, NavView, ProvinceId } from "../types";
import { TRANSLATIONS } from "../data/i18n";
import { getProvinceShortLabel } from "../data/agroData";

interface SidebarProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  language: Language;
  activeProvince: ProvinceId;
  totalScans: number;
}

export function Sidebar({
  activeView,
  onSelectView,
  language,
  activeProvince,
  totalScans,
}: SidebarProps) {
  const t = TRANSLATIONS[language];

  const navItems: { id: NavView; label: string; Icon: typeof LayoutDashboard; count?: number }[] = [
    { id: "overview", label: t.nav.overview, Icon: LayoutDashboard },
    { id: "doctor", label: t.nav.doctor, Icon: ScanSearch },
    { id: "planner", label: t.nav.planner, Icon: CalendarClock },
    { id: "history", label: t.nav.history, Icon: ClipboardList, count: totalScans },
  ];

  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeView)
  );
  const isRtl = language === "ur";

  return (
    <>
      {/* Fixed Desktop Floating Glass Sidebar */}
      <aside className="no-print glass-chrome hidden lg:fixed lg:inset-y-0 lg:start-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-e lg:border-emerald-950/[0.08] lg:shadow-[4px_0_24px_-12px_rgba(20,83,45,0.08)] dark:lg:border-[#22C55E]/[0.14] dark:lg:shadow-[4px_0_32px_-12px_rgba(0,0,0,0.65)]">
        {/* Brand Block with Floating Hero Emblem */}
        <div className="flex h-16 items-center gap-3 border-b border-emerald-950/[0.07] px-5 dark:border-[#22C55E]/[0.12]">
          <div className="animate-float-idle flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14532D] text-white shadow-[0_8px_18px_-4px_rgba(20,83,45,0.45)] dark:bg-[#22C55E] dark:text-[#07140C] dark:shadow-[0_0_22px_-3px_rgba(34,197,94,0.55)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21V10" />
              <path d="M12 14C7.5 14 5 10.8 5 6.2c4.3 0 7 2.4 7 7.8Z" />
              <path d="M12 11c4.5 0 7-2.9 7-7.2-4.2 0-7 2.2-7 7.2Z" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-bold tracking-tight text-[#1E293B] dark:text-slate-100">
              {t.appName}
            </p>
            <p className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.versionBadge}
            </p>
          </div>
        </div>

        {/* Navigation Links with Smoothly Gliding Active Pill */}
        <nav aria-label="Primary" className="flex-1 px-3 py-5">
          <div className="relative flex flex-col gap-1.5">
            {/* Animated Sliding Active Pill (44px item + 6px gap = 50px stride) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-11 rounded-xl bg-[#14532D] shadow-[0_8px_20px_-6px_rgba(20,83,45,0.45)] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border dark:border-[#22C55E]/35 dark:bg-[#22C55E]/15 dark:shadow-[0_0_22px_-6px_rgba(34,197,94,0.35)]"
              style={{
                transform: `translate3d(0, ${activeIndex * 50}px, 0)`,
              }}
            />

            {navItems.map(({ id, label, Icon, count }) => {
              const isActive = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectView(id)}
                  className={`group relative z-10 flex h-11 w-full items-center justify-between gap-3 rounded-xl px-3.5 text-start text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:focus-visible:outline-[#22C55E] ${
                    isActive
                      ? "text-white dark:text-[#22C55E]"
                      : "text-slate-600 hover:bg-[#14532D]/[0.05] hover:text-[#1E293B] dark:text-slate-300 dark:hover:bg-[#22C55E]/[0.07] dark:hover:text-white"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "scale-105 text-emerald-100 dark:text-[#22C55E]"
                          : "text-slate-400 group-hover:scale-105 group-hover:text-[#14532D] dark:text-slate-400 dark:group-hover:text-[#22C55E]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{label}</span>
                  </span>
                  {typeof count === "number" && (
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive
                          ? "text-emerald-100 dark:text-[#22C55E]"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Quiet Regional Context Footer inside Sidebar */}
        <div className="border-t border-emerald-950/[0.07] px-5 py-4 dark:border-[#22C55E]/[0.12]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{t.regionSeasonPrefix}</span>
            <span className="font-medium text-[#1E293B] dark:text-slate-100">
              {getProvinceShortLabel(activeProvince, language)}
            </span>
          </div>
          <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{t.currentSeason}</span>
            <span className="font-mono text-[11px] text-[#14532D] dark:text-[#22C55E]">PK</span>
          </div>
        </div>
      </aside>

      {/* Mobile Compact Glass Bottom Navigation Bar with Sliding Top Pill */}
      <nav
        aria-label="Mobile navigation"
        className="no-print glass-chrome fixed inset-x-0 bottom-0 z-30 border-t border-emerald-950/[0.08] dark:border-[#22C55E]/[0.14] lg:hidden"
      >
        <div className="relative grid grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 start-0 h-0.5 w-1/4 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translate3d(${(isRtl ? -activeIndex : activeIndex) * 100}%, 0, 0)`,
            }}
          >
            <div className="mx-auto h-full w-10 rounded-full bg-[#14532D] dark:bg-[#22C55E]" />
          </div>

          {navItems.map(({ id, label, Icon }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectView(id)}
                className={`flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "text-[#14532D] dark:text-[#22C55E]"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="max-w-full truncate px-1">{label.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
