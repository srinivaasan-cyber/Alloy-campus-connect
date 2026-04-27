import { cn } from "../../utils/cn";

type Tone = "action" | "urgency" | "growth" | "status" | "explore";

function toneBar(tone: Tone) {
  switch (tone) {
    case "action":
      return "bg-gradient-to-r from-action-400 to-blue-500";
    case "urgency":
      return "bg-gradient-to-r from-urgency-400 to-urgency-600";
    case "growth":
      return "bg-gradient-to-r from-growth-400 to-growth-500";
    case "status":
      return "bg-gradient-to-r from-status-400 to-status-600";
    case "explore":
      return "bg-gradient-to-r from-explore-400 to-explore-500";
    default:
      return "bg-white";
  }
}

export function ProgressBar({
  value,
  max,
  tone = "status",
  className,
}: {
  value: number;
  max: number;
  tone?: Tone;
  className?: string;
}) {
  const safeMax = max <= 0 ? 1 : max;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));
  return (
    <div className={cn("h-2 w-full rounded-full bg-gray-200", className)}>
      <div
        className={cn("h-2 rounded-full", toneBar(tone))}
        style={{ width: `${pct}%` }}
        aria-label={`Progress ${pct}%`}
      />
    </div>
  );
}

