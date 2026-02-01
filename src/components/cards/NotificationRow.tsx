import type { NotificationItem } from "../../types";
import { Card } from "../ui/Card";
import { cn } from "../../utils/cn";

function iconFor(type: NotificationItem["type"]) {
  switch (type) {
    case "event":
      return "📅";
    case "society":
      return "🧩";
    case "collab":
      return "🤝";
    case "system":
      return "✨";
    default:
      return "🔔";
  }
}

export default function NotificationRow({ item }: { item: NotificationItem }) {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-xl">
          {iconFor(item.type)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate text-sm font-semibold text-zinc-50">
              {item.title}
            </div>
            <div className={cn("shrink-0 text-xs text-zinc-400")}>{item.timeAgo}</div>
          </div>
          <div className="mt-1 text-sm text-zinc-200">{item.body}</div>
        </div>
      </div>
    </Card>
  );
}

