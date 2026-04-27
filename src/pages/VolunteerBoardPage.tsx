import { useMemo, useState } from "react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { events } from "../data";
import VolunteerRoleCardComponent from "../components/VolunteerRoleCard";

export default function VolunteerBoardPage() {
  const { toast, showToast, dismiss } = useToast();
  const [query, setQuery] = useState("");

  const upcomingEvents = useMemo(() => events.filter((e) => e.status === "upcoming"), []);
  const opportunities = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = upcomingEvents.flatMap((event) =>
      event.volunteerRoles.map((role) => ({ event, role })),
    );
    if (!q) return list;
    return list.filter(
      ({ event, role }) =>
        event.title.toLowerCase().includes(q) ||
        role.title.toLowerCase().includes(q) ||
        role.skillsRequired.some((s) => s.toLowerCase().includes(q)),
    );
  }, [query, upcomingEvents]);

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-gray-900">Volunteer Opportunities</div>
            <div className="mt-1 text-sm text-gray-600">Flattened from upcoming events (mock).</div>
          </div>
          <ChipSummary text={`${opportunities.length} roles`} />
        </div>
        <div className="mt-3">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search roles / skills..." />
        </div>
        <div className="mt-3">
          <Button variant="secondary" onClick={() => showToast("info", "Filters are UI-only in this prototype.")}>
            Tips
          </Button>
        </div>
      </Card>

      <div className="space-y-3">
        {opportunities.map(({ event, role }) => (
          <Card key={role.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-gray-900">{event.title}</div>
                <div className="mt-1 text-xs font-semibold text-gray-600">
                  {event.dateLabel ?? event.date.toDate().toLocaleDateString()}
                </div>
              </div>
              <div className="shrink-0 rounded-full border border-blue-200 bg-blue-50 px-2 py-1 text-[11px] font-extrabold text-blue-800">
                {role.status === "open" ? "Open" : "Closed"}
              </div>
            </div>
            <div className="mt-3">
              <VolunteerRoleCardComponent
                role={role}
                onApply={() => showToast("success", "Application started! (mock)")}
              />
            </div>
          </Card>
        ))}
      </div>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

function ChipSummary({ text }: { text: string }) {
  return (
    <div className="shrink-0 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-extrabold text-gray-700">
      {text}
    </div>
  );
}

