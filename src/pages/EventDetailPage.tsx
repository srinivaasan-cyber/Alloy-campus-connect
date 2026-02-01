import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import { events, societies } from "../data";
import { accentBg, accentText } from "../utils/accent";
import { cn } from "../utils/cn";

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = useMemo(() => events.find((e) => e.id === id), [id]);
  const society = useMemo(
    () => (event ? societies.find((s) => s.id === event.societyId) : undefined),
    [event],
  );
  const [rsvped, setRsvped] = useState(false);

  if (!event || !society) {
    return (
      <Card className="p-4">
        <div className="text-sm font-semibold text-zinc-50">Event not found</div>
        <div className="mt-2">
          <Button onClick={() => navigate("/events")}>Back to events</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <PlaceholderMedia
        emoji={event.bannerEmoji}
        accent={event.accent}
        className="h-40 w-full"
        label={`${event.dateLabel} • ${event.timeLabel}`}
      />

      <Card className="p-4">
        <div className="text-lg font-extrabold text-zinc-50">{event.title}</div>
        <div className="mt-2 text-sm text-zinc-200">{event.description}</div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Chip className={cn("ring-1", accentBg(event.accent), accentText(event.accent))}>
            {event.location}
          </Chip>
          <Chip>{event.dateLabel}</Chip>
          <Chip>{event.timeLabel}</Chip>
          {event.tags.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => setRsvped((v) => !v)}>
            {rsvped ? "RSVP’d (UI)" : "RSVP (UI)"}
          </Button>
          <Link to={`/society/${society.id}`} className="w-full">
            <Button className="w-full">View society</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

