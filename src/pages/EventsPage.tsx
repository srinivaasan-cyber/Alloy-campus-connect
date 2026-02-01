import { useMemo, useState } from "react";
import EventCard from "../components/cards/EventCard";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import { Input } from "../components/ui/Input";
import { events, societies } from "../data";
import { cn } from "../utils/cn";
import { accentBg, accentText } from "../utils/accent";

export default function EventsPage() {
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const enriched = events.map((e) => ({
      event: e,
      society: societies.find((s) => s.id === e.societyId)!,
    }));
    if (!q) return enriched;
    return enriched.filter(
      ({ event, society }) =>
        event.title.toLowerCase().includes(q) ||
        event.location.toLowerCase().includes(q) ||
        society.name.toLowerCase().includes(q) ||
        event.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query]);

  const featured = rows[0];
  const rest = rows.slice(1);

  return (
    <div className="space-y-4">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search events, tags, societies..."
      />

      {featured ? (
        <Card className="overflow-hidden">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-zinc-50">Next up</div>
              {featured.event.urgency ? (
                <span className="rounded-full border border-rose-400/20 bg-rose-500/15 px-2.5 py-1 text-xs font-extrabold text-rose-100">
                  {featured.event.urgency}
                </span>
              ) : (
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold text-zinc-200">
                  Don’t miss
                </span>
              )}
            </div>

            <div className="mt-3 flex gap-3">
              <PlaceholderMedia
                emoji={featured.event.bannerEmoji}
                accent={featured.event.accent}
                className="h-20 w-20"
                label={featured.event.dateLabel}
              />
              <div className="min-w-0 flex-1">
                <div className="truncate text-base font-extrabold text-zinc-50">
                  {featured.event.title}
                </div>
                <div className="mt-1 truncate text-sm text-zinc-300">
                  {featured.society.name} • {featured.event.timeLabel}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Chip className={cn("ring-1", accentBg(featured.event.accent), accentText(featured.event.accent))}>
                    {featured.event.location}
                  </Chip>
                  {typeof featured.event.spotsLeft === "number" ? (
                    <Chip className="border border-amber-400/20 bg-amber-500/15 text-amber-100">
                      {featured.event.spotsLeft} spots left
                    </Chip>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </Card>
      ) : null}

      <div className="space-y-3">
        {rest.map(({ event, society }) => (
          <EventCard key={event.id} event={event} society={society} />
        ))}
      </div>
    </div>
  );
}

