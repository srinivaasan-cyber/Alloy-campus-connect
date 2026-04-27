import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import type { ToastState, ToastType } from "../hooks/useToast";

function toneClasses(type: ToastType) {
  switch (type) {
    case "success":
      return "border-green-200 bg-green-50 text-green-900";
    case "error":
      return "border-red-200 bg-red-50 text-red-900";
    case "info":
    default:
      return "border-blue-200 bg-blue-50 text-blue-900";
  }
}

export default function Toast({
  toast,
  onClose,
}: {
  toast: ToastState | null;
  onClose?: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast) {
      setVisible(false);
      return;
    }
    setVisible(false);
    const raf = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(raf);
  }, [toast?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!toast) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[430px] px-4 pb-6">
      <div
        className={cn(
          "rounded-2xl border px-4 py-3 shadow-md transition-all duration-200",
          toneClasses(toast.type),
          visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold uppercase tracking-wide">{toast.type}</div>
            <div className="mt-1 text-sm font-semibold">{toast.message}</div>
          </div>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-transparent bg-white/50 px-2 py-1 text-xs font-semibold text-gray-800 hover:bg-white"
            >
              Dismiss
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

