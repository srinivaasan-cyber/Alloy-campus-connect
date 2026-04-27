import NotificationRow from "../components/cards/NotificationRow";
import { Card } from "../components/ui/Card";
import { useNotifications } from "../hooks/useNotifications";
import { useCurrentUser } from "../hooks/useCurrentUser";

export default function NotificationsPage() {
  const { user } = useCurrentUser();
  const { notifications, loading } = useNotifications(user?.uid);
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Your notifications</div>
        <div className="mt-1 text-sm text-gray-600">
          Everything here is mock — just UI for the prototype.
        </div>
      </Card>

      <div className="space-y-3">
        {loading
          ? Array.from({ length: 3 }).map((_, idx) => (
              <Card key={idx} className="animate-pulse p-4">
                <div className="h-4 w-48 rounded bg-gray-200" />
              </Card>
            ))
          : null}
        {!loading && !notifications.length ? (
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900">No notifications yet</div>
          </Card>
        ) : null}
        {!loading && notifications.map((n) => (
          <NotificationRow key={n.id} item={n} />
        ))}
      </div>
    </div>
  );
}

