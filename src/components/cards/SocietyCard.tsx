import { useNavigate } from "react-router-dom";
import type { Society } from "../../types";
import { accentDot, accentText } from "../../utils/accent";
import { cn } from "../../utils/cn";
import { Card } from "../ui/Card";
import { Chip } from "../ui/Chip";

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
          </div>
        </div>
      </div>
    </Card>
  );
}

