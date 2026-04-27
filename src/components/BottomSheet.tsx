import { useEffect, useMemo, useState } from "react";
import { cn } from "../utils/cn";

export default function BottomSheet({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  const [rendered, setRendered] = useState(isOpen);

  const shouldAnimate = useMemo(() => rendered && isOpen, [rendered, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      return;
    }

    const t = window.setTimeout(() => setRendered(false), 200);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!rendered) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-label="Close bottom sheet"
      />

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 rounded-t-3xl bg-[#FAF7F2] shadow-xl ring-1 ring-gray-200 transition-transform duration-200 ease-out",
          shouldAnimate ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="px-4 pb-4 pt-3">
          {title ? (
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-gray-900">{title}</div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-800 shadow-sm hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          ) : null}

          <div className="mt-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

