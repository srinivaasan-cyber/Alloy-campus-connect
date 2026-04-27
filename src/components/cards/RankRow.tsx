import { useNavigate } from "react-router-dom";
import type { Society } from "../../types";
import { Card } from "../ui/Card";
import { cn } from "../../utils/cn";
import { accentDot } from "../../utils/accent";

export default function RankRow({ rank, society }: { rank: number; society: Society }) {
  const navigate = useNavigate();
  return (
    <Card onClick={() => navigate(`/society/${society.id}`)} className="p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-50 text-sm font-extrabold text-gray-900">
          #{rank}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-50 text-xl">
          {society.coverEmoji}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={cn("h-2 w-2 rounded-full", accentDot(society.accent))} />
            <div className="truncate text-sm font-semibold text-gray-900">
              {society.name}
            </div>
          </div>
          <div className="truncate text-xs text-gray-600">{society.tagline}</div>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-gray-900">{society.points}</div>
          <div className="text-xs text-gray-600">points</div>
        </div>
      </div>
    </Card>
  );
}

