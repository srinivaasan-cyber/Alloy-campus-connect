import { cn } from "../../utils/cn";

export function IconButton({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-50 transition hover:bg-white/10 active:scale-[0.98]",
        className,
      )}
    >
      {children}
    </button>
  );
}

