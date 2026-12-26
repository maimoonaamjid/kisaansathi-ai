import { useEffect, useState } from "react";

interface AnimatedMeterBarProps {
  percentage: number;
  barClassName: string;
  trackClassName?: string;
  heightClassName?: string;
  delayMs?: number;
}

export function AnimatedMeterBar({
  percentage,
  barClassName,
  trackClassName = "bg-slate-200/75 dark:bg-[#0B1210]/80",
  heightClassName = "h-2",
  delayMs = 0,
}: AnimatedMeterBarProps) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setMounted(true);
      return;
    }

    let rafId = 0;
    const timer = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(() => setMounted(true));
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
    };
  }, [delayMs, clamped]);

  return (
    <div
      className={`w-full overflow-hidden rounded-full ${heightClassName} ${trackClassName}`}
    >
      <div
        className={`h-full w-full origin-left rtl:origin-right rounded-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${barClassName}`}
        style={{
          transform: `scaleX(${mounted ? clamped / 100 : 0})`,
        }}
      />
    </div>
  );
}
