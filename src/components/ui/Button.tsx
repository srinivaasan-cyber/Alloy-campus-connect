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
      "bg-blue-600 text-white shadow-sm hover:bg-blue-700",
    secondary:
      "bg-white text-gray-900 hover:bg-gray-50 border border-gray-200 shadow-sm",
    ghost: "bg-transparent text-gray-900 hover:bg-gray-50 border border-gray-200",
  };
  return (
    <button {...props} className={cn(base, styles[variant], className)}>
      {children}
    </button>
  );
}

