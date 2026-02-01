import { cn } from "../../utils/cn";
import { accentBg, accentText, type Accent } from "../../utils/accent";

export function PlaceholderMedia({
  emoji,
  accent = "cyan",
  className,
  label,
}: {
  emoji: string;
  accent?: Accent;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl ring-1",
        accentBg(accent),
        className,
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/30" />
      <div className="relative flex h-full w-full items-end justify-between p-4">
        <div className="text-4xl leading-none">{emoji}</div>
        {label ? (
          <div className={cn("text-xs font-semibold", accentText(accent))}>
            {label}
          </div>
        ) : null}
      </div>
    </div>
  );
}

