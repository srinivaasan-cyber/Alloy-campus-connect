import { useMemo, useState } from "react";
import EventCard from "../components/cards/EventCard";
import { Input } from "../components/ui/Input";
import { events, societies } from "../data";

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

  return (
    <div className="space-y-4">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search events, tags, societies..."
      />
      <div className="space-y-3">
        {rows.map(({ event, society }) => (
          <EventCard key={event.id} event={event} society={society} />
        ))}
      </div>
    </div>
  );
}

