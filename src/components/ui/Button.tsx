import { cn } from "../../utils/cn";

type Variant = "primary" | "secondary" | "ghost";

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed";
  const styles: Record<Variant, string> = {
    primary:
      "bg-white text-zinc-950 shadow-[0_12px_26px_-18px_rgba(255,255,255,0.35)] hover:bg-white/90",
    secondary: "bg-zinc-800 text-zinc-50 hover:bg-zinc-700 border border-white/10",
    ghost: "bg-transparent text-zinc-100 hover:bg-white/5 border border-white/10",
  };
  return (
    <button {...props} className={cn(base, styles[variant], className)}>
      {children}
    </button>
  );
}

