import { useMemo, useState } from "react";
import EventCard from "../components/cards/EventCard";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import { Input } from "../components/ui/Input";
import { useEvents } from "../hooks/useEvents";
import { useSocieties } from "../hooks/useSocieties";
import { cn } from "../utils/cn";
import { accentBg, accentText } from "../utils/accent";

export default function EventsPage() {
  const [query, setQuery] = useState("");
  const { events, loading, error } = useEvents();
  const { societies } = useSocieties();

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
        <Card className="relative overflow-hidden before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-gradient-to-b before:from-orange-500 before:to-red-500 before:content-['']">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-gray-900">Next up</div>
              {featured.event.urgency ? (
                <span className="rounded-full bg-gradient-to-r from-orange-600 to-red-500 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm">
                  {featured.event.urgency}
                </span>
              ) : (
                <span className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-gray-600 shadow-sm">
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
                <div className="truncate text-base font-extrabold text-gray-900">
                  {featured.event.title}
                </div>
                <div className="mt-1 truncate text-sm text-gray-600">
                  {featured.society.name} • {featured.event.timeLabel}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Chip className={cn("ring-1", accentBg(featured.event.accent), accentText(featured.event.accent))}>
                    {featured.event.location}
                  </Chip>
                  {typeof featured.event.spotsLeft === "number" ? (
                    <Chip className="bg-orange-600 text-white border border-orange-600">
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
        {loading
          ? Array.from({ length: 3 }).map((_, idx) => (
              <Card key={idx} className="animate-pulse p-4">
                <div className="h-4 w-32 rounded bg-gray-200" />
                <div className="mt-3 h-20 rounded bg-gray-200" />
              </Card>
            ))
          : null}
        {error && !loading ? (
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900">Failed to load events</div>
            <div className="mt-1 text-sm text-gray-600">{error}</div>
          </Card>
        ) : null}
        {!loading && !error && !rows.length ? (
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900">No events found</div>
            <div className="mt-1 text-sm text-gray-600">Try another search term.</div>
          </Card>
        ) : null}
        {!loading && !error && rest.map(({ event, society }) => (
          <EventCard key={event.id} event={event} society={society} />
        ))}
      </div>
    </div>
  );
}

