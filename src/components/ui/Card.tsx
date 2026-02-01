import { cn } from "../../utils/cn";

export function Card({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const clickable = typeof onClick === "function";
  return (
    <div
      onClick={onClick}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      className={cn(
        "rounded-2xl border border-white/10 bg-zinc-900/70 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]",
        clickable && "cursor-pointer active:scale-[0.99] transition",
        className,
      )}
    >
      {children}
    </div>
  );
}

