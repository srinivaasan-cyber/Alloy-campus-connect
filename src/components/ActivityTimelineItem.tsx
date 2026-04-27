import type { EventParticipation } from "../types";
import { Card } from "./ui/Card";
import { cn } from "../utils/cn";

function roleBadge(role: EventParticipation["role"]) {
  switch (role) {
    case "organizer":
      return "bg-violet-100 text-violet-800 border-violet-200";
    case "volunteer":
      return "bg-teal-100 text-teal-800 border-teal-200";
    case "performer":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "startup":
      return "bg-rose-100 text-rose-800 border-rose-200";
    case "attendee":
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
}

function statusChip(status: EventParticipation["status"]) {
  switch (status) {
    case "attended":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "missed":
      return "bg-gray-100 text-gray-700 border-gray-200";
    case "cancelled":
      return "bg-red-100 text-red-800 border-red-200";
    case "registered":
    default:
      return "bg-blue-100 text-blue-800 border-blue-200";
  }
}

export default function ActivityTimelineItem({
  participation,
  eventName,
}: {
  participation: EventParticipation;
  eventName: string;
}) {
  const dateStr = participation.date.toDate().toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-extrabold text-gray-900">{eventName}</div>
          <div className="mt-1 text-xs font-semibold text-gray-600">{dateStr}</div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border", roleBadge(participation.role))}>
            {participation.role === "organizer"
              ? "Organizer"
              : participation.role === "volunteer"
                ? "Volunteer"
                : participation.role === "performer"
                  ? "Performer"
                  : participation.role === "startup"
                    ? "Startup"
                    : "Attendee"}
          </div>
          <div className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border", statusChip(participation.status))}>
            {participation.status === "attended"
              ? "Attended"
              : participation.status === "missed"
                ? "Missed"
                : participation.status === "cancelled"
                  ? "Cancelled"
                  : "Registered"}
          </div>
        </div>
      </div>
    </Card>
  );
}

