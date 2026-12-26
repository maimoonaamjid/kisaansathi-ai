import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { ToastMessage } from "../types";

interface ToastStackProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="no-print fixed bottom-20 end-4 z-50 flex w-full max-w-sm flex-col gap-2.5 sm:bottom-6 sm:end-6"
    >
      {toasts.map((toast) => {
        const isError = toast.type === "error";
        const isSuccess = toast.type === "success";
        const Icon = isError ? AlertCircle : isSuccess ? CheckCircle2 : Info;
        const iconColor = isError
          ? "text-[#DC2626] dark:text-[#F87171]"
          : isSuccess
            ? "text-[#14532D] dark:text-[#22C55E]"
            : "text-[#D97706] dark:text-[#FBBF24]";

        return (
          <div
            key={toast.id}
            role="status"
            className="glass-surface animate-rise-in flex items-start gap-3 rounded-xl px-4 py-3.5 shadow-lg shadow-slate-900/10 dark:shadow-black/50"
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#1E293B] dark:text-slate-100">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:hover:bg-[#0B1210] dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
