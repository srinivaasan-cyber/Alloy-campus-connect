import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { events, mockUser } from "../data";
import ActivityTimelineItemComponent from "../components/ActivityTimelineItem";
import { Chip } from "../components/ui/Chip";

export default function ActivityTimelinePage() {
  const navigate = useNavigate();
  const { toast, showToast, dismiss } = useToast();

  const history = useMemo(
    () => [...mockUser.eventHistory].sort((a, b) => b.date.toMillis() - a.date.toMillis()),
    [],
  );

  const uniqueEventsCount = useMemo(() => new Set(history.map((h) => h.eventId)).size, [history]);
  const rolesCount = history.length;
  const societiesCount = mockUser.joinedSocietyIds.length;

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-gray-900">Activity Timeline</div>
            <div className="mt-1 text-xs font-semibold text-gray-600">
              {uniqueEventsCount} Events • {rolesCount} Roles • {societiesCount} Societies
            </div>
          </div>
          <Button variant="secondary" onClick={() => navigate("/profile")}>
            Back
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Chip className="bg-blue-50 text-blue-800 border-blue-200">Live mock timeline</Chip>
          <Chip className="bg-white border-gray-200 text-gray-700">UI-only</Chip>
        </div>

        <div className="mt-4">
          <Button className="w-full" variant="secondary" onClick={() => showToast("info", "Coming soon")}>
            Download Activity Report
          </Button>
        </div>
      </Card>

      <div className="space-y-3">
        {history.length ? (
          history.map((p) => (
            <ActivityTimelineItemComponent
              key={`${p.eventId}-${p.date.toMillis()}`}
              participation={p}
              eventName={events.find((e) => e.id === p.eventId)?.title ?? "Event"}
            />
          ))
        ) : (
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900">No activity yet</div>
          </Card>
        )}
      </div>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

