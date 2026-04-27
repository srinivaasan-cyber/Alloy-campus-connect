import { useNavigate } from "react-router-dom";
import type { Collaboration, Society } from "../../types";
import { accentBg, accentText } from "../../utils/accent";
import { cn } from "../../utils/cn";
import { Card } from "../ui/Card";
import { Chip } from "../ui/Chip";
import { Button } from "../ui/Button";

export default function CollaborationCard({
  collab,
  society,
}: {
  collab: Collaboration;
  society: Society;
}) {
  const navigate = useNavigate();
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-50 text-xl">
              {society.coverEmoji}
            </div>
            <div className="min-w-0">
              <button
                onClick={() => navigate(`/society/${society.id}`)}
                className="truncate text-sm font-semibold text-gray-900 hover:underline"
              >
                {society.name}
              </button>
              <div className="text-xs text-gray-600">{collab.timeAgo}</div>
            </div>
          </div>
          <div className="mt-3 text-sm font-semibold text-gray-900">
            {collab.title}
          </div>
          <div className="mt-1 text-sm text-gray-600">{collab.description}</div>
        </div>
        <div className={cn("h-10 w-10 rounded-2xl ring-1", accentBg(society.accent))} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Chip className={cn("ring-1", accentBg(society.accent), accentText(society.accent))}>
          {society.category}
        </Chip>
        {collab.tags.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="secondary">Message (UI)</Button>
        <Button>Join collab</Button>
      </div>
    </Card>
  );
}

