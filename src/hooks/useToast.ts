import { useEffect, useState } from "react";

export type ToastType = "success" | "error" | "info";

export type ToastState = {
  id: string;
  type: ToastType;
  message: string;
};

export function useToast() {
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(t);
  }, [toast?.id]);

  const showToast = (type: ToastType, message: string) => {
    setToast({ id: String(Date.now()), type, message });
  };

  return { toast, showToast, dismiss: () => setToast(null) };
}

