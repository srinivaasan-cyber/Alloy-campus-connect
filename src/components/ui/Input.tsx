import { cn } from "../../utils/cn";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-12 w-full rounded-xl border border-white/10 bg-zinc-900/70 px-4 text-sm text-zinc-50 placeholder:text-zinc-400 outline-none focus:border-white/20 focus:ring-2 focus:ring-white/10",
        className,
      )}
    />
  );
}

