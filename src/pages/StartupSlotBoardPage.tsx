import { useMemo, useState } from "react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { events } from "../data";
import StartupSlotCardComponent from "../components/StartupSlotCard";

export default function StartupSlotBoardPage() {
  const { toast, showToast, dismiss } = useToast();
  const [query, setQuery] = useState("");

  const upcomingEvents = useMemo(() => events.filter((e) => e.status === "upcoming"), []);
  const opportunities = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = upcomingEvents.flatMap((event) =>
      event.startupSlots.map((slot) => ({ event, slot })),
    );
    if (!q) return list;
    return list.filter(
      ({ event, slot }) =>
        event.title.toLowerCase().includes(q) ||
        slot.title.toLowerCase().includes(q) ||
        slot.description.toLowerCase().includes(q),
    );
  }, [query, upcomingEvents]);

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-gray-900">Startup Slots</div>
            <div className="mt-1 text-sm text-gray-600">Flattened from upcoming events (mock).</div>
          </div>
          <div className="shrink-0 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-extrabold text-gray-700">
            {opportunities.length} slots
          </div>
        </div>
        <div className="mt-3">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search slots..." />
        </div>
        <div className="mt-3">
          <Button variant="secondary" onClick={() => showToast("info", "Pitch flow is UI-only in this prototype.")}>
            Tips
          </Button>
        </div>
      </Card>

      <div className="space-y-3">
        {opportunities.map(({ event, slot }) => (
          <Card key={slot.id} className="p-4">
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-gray-900">{event.title}</div>
              <div className="mt-1 text-xs font-semibold text-gray-600">
                {event.dateLabel ?? event.date.toDate().toLocaleDateString()}
              </div>
            </div>
            <div className="mt-3">
              <StartupSlotCardComponent
                slot={slot}
                onPitch={() => showToast("success", "Pitch opened! (mock)")}
              />
            </div>
          </Card>
        ))}
      </div>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

