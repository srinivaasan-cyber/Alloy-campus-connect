import { useNavigate } from "react-router-dom";
import type { Event, Society } from "../../types";
import { cn } from "../../utils/cn";
import { accentBg, accentText } from "../../utils/accent";
import { Card } from "../ui/Card";
import { Chip } from "../ui/Chip";
import { PlaceholderMedia } from "../ui/PlaceholderMedia";

function urgencyStyle(urgency: NonNullable<Event["urgency"]>) {
  switch (urgency) {
    case "Starting soon":
      return "bg-orange-600 text-white border border-orange-600";
    case "Limited spots":
      return "bg-orange-600 text-white border border-orange-600";
    case "Today":
      return "bg-emerald-600 text-white border border-emerald-600";
    default:
      return "border border-gray-200 bg-white text-gray-900";
  }
}

export default function EventCard({
  event,
  society,
}: {
  event: Event;
  society: Society;
}) {
  const navigate = useNavigate();
  return (
    <Card onClick={() => navigate(`/event/${event.id}`)} className="p-4">
      <div className="flex gap-3">
        <PlaceholderMedia
          emoji={event.bannerEmoji}
          accent={event.accent}
          className="h-16 w-16 ring-1"
          label={event.dateLabel}
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-gray-900">
            {event.title}
          </div>
          <div className="mt-0.5 truncate text-xs text-gray-600">
            {society.name} • {event.timeLabel} • {event.location}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Chip className={cn("ring-1", accentBg(event.accent), accentText(event.accent))}>
              {event.dateLabel}
            </Chip>
            {event.urgency ? (
              <Chip className={cn(urgencyStyle(event.urgency))}>
                {event.urgency}
              </Chip>
            ) : null}
            {typeof event.spotsLeft === "number" ? (
              <Chip className="bg-orange-600 text-white border border-orange-600">
                {event.spotsLeft} spots left
              </Chip>
            ) : null}
            {event.tags.slice(0, 2).map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

