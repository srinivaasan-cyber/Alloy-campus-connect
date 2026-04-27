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
        "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-900 shadow-sm transition hover:bg-gray-50 active:scale-[0.98]",
        className,
      )}
    >
      {children}
    </button>
  );
}

