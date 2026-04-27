import type { NotificationItem } from "../../types";
import { Card } from "../ui/Card";
import { cn } from "../../utils/cn";

function iconFor(type: NotificationItem["type"]) {
  switch (type) {
    case "event_reminder":
      return "📅";
    case "society_update":
      return "🧩";
    case "collab_request":
      return "🤝";
    case "sponsorship_update":
      return "💼";
    case "marketplace_inquiry":
      return "🛍️";
    case "badge_earned":
      return "⭐";
    case "volunteer_accepted":
      return "✅";
    case "startup_slot_approved":
      return "🚀";
    default:
      return "🔔";
  }
}

export default function NotificationRow({ item }: { item: NotificationItem }) {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-50 text-xl">
          {iconFor(item.type)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate text-sm font-semibold text-gray-900">
              {item.title}
            </div>
            <div className={cn("shrink-0 text-xs text-gray-600")}>{item.timeAgo}</div>
          </div>
          <div className="mt-1 text-sm text-gray-600">{item.body}</div>
        </div>
      </div>
    </Card>
  );
}

