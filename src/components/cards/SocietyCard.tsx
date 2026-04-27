import { useNavigate } from "react-router-dom";
import type { Society } from "../../types";
import { accentDot, accentText } from "../../utils/accent";
import { cn } from "../../utils/cn";
import { Card } from "../ui/Card";
import { Chip } from "../ui/Chip";

function labelStyle(label: Society["labels"][number]) {
  switch (label) {
    case "Trending":
      return "bg-emerald-600 text-white border border-emerald-600";
    case "Fastest growing":
      return "bg-emerald-600 text-white border border-emerald-600";
    case "Top this week":
      return "bg-violet-600 text-white border border-violet-600";
    default:
      return "border border-gray-200 bg-white text-gray-900";
  }
}

export default function SocietyCard({
  society,
  featured,
}: {
  society: Society;
  featured?: boolean;
}) {
  const navigate = useNavigate();
  return (
    <Card
      onClick={() => navigate(`/society/${society.id}`)}
      className={cn(
        "p-4",
        featured &&
          "relative overflow-hidden before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-gradient-to-b before:from-teal-500 before:to-violet-500 before:content-['']",
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 text-2xl">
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
          <div className="mt-2 flex flex-wrap gap-2">
            <Chip className={cn("border-gray-200", accentText(society.accent))}>
              {society.category}
            </Chip>
            <Chip>{society.membersCount} members</Chip>
            <Chip className="bg-emerald-600 text-white border border-emerald-600">
              +{society.weeklyJoins} joined this week
            </Chip>
            {society.labels.slice(0, 2).map((l) => (
              <Chip key={l} className={cn(labelStyle(l))}>
                {l}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

