import NotificationRow from "../components/cards/NotificationRow";
import { Card } from "../components/ui/Card";
import { notifications } from "../data";

export default function NotificationsPage() {
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="text-sm font-semibold text-zinc-50">Your notifications</div>
        <div className="mt-1 text-sm text-zinc-300">
          Everything here is mock — just UI for the prototype.
        </div>
      </Card>

      <div className="space-y-3">
        {notifications.map((n) => (
          <NotificationRow key={n.id} item={n} />
        ))}
      </div>
    </div>
  );
}

