import { useNavigate } from "react-router-dom";
import type { Society } from "../../types";
import { accentDot, accentText } from "../../utils/accent";
import { cn } from "../../utils/cn";
import { Card } from "../ui/Card";
import { Chip } from "../ui/Chip";

function labelStyle(label: Society["labels"][number]) {
  switch (label) {
    case "Trending":
      return "border-rose-400/20 bg-rose-500/15 text-rose-100";
    case "Fastest growing":
      return "border-emerald-400/20 bg-emerald-500/15 text-emerald-100";
    case "Top this week":
      return "border-amber-400/20 bg-amber-500/15 text-amber-100";
    default:
      return "border-white/10 bg-white/5 text-zinc-200";
  }
}

export default function SocietyCard({ society }: { society: Society }) {
  const navigate = useNavigate();
  return (
    <Card
      onClick={() => navigate(`/society/${society.id}`)}
      className="p-4"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-2xl">
          {society.coverEmoji}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={cn("h-2 w-2 rounded-full", accentDot(society.accent))} />
            <div className="truncate text-sm font-semibold text-zinc-50">
              {society.name}
            </div>
          </div>
          <div className="truncate text-xs text-zinc-400">{society.tagline}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Chip className={cn("border-white/10", accentText(society.accent))}>
              {society.category}
            </Chip>
            <Chip>{society.membersCount} members</Chip>
            <Chip>+{society.weeklyJoins} joined this week</Chip>
            {society.labels.slice(0, 2).map((l) => (
              <Chip key={l} className={cn("border", labelStyle(l))}>
                {l}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

