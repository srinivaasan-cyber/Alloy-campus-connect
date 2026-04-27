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
        "rounded-2xl border border-gray-200 bg-white shadow-sm",
        clickable && "cursor-pointer active:scale-[0.99] transition",
        className,
      )}
    >
      {children}
    </div>
  );
}

