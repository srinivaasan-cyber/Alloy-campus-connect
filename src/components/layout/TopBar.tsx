import { useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IconButton } from "../ui/IconButton";
import { mockUser, notifications } from "../../data";
import { Bell } from "lucide-react";

const titleByPath: Array<{ match: (p: string) => boolean; title: string }> = [
  { match: (p) => p.startsWith("/home"), title: "Campus Connect" },
  { match: (p) => p.startsWith("/societies") || p.startsWith("/society/"), title: "Societies" },
  { match: (p) => p.startsWith("/events") || p.startsWith("/event/"), title: "Events" },
  { match: (p) => p.startsWith("/collaborations"), title: "Collaborations" },
  { match: (p) => p.startsWith("/leaderboard"), title: "Leaderboard" },
  { match: (p) => p.startsWith("/marketplace"), title: "Marketplace" },
  { match: (p) => p.startsWith("/notifications"), title: "Notifications" },
  { match: (p) => p.startsWith("/profile"), title: "Profile" }
];

export default function TopBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const title = useMemo(() => {
    const found = titleByPath.find((x) => x.match(location.pathname));
    return found?.title ?? "Campus Connect";
  }, [location.pathname]);

  const hasUnread = useMemo(() => {
    return notifications.some((n) => n.userId === mockUser.uid && !n.read);
  }, []);

  return (
    <div className="sticky top-0 z-30 border-b border-gray-200 bg-[#FAF7F2]/85 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50 active:scale-[0.98]"
          aria-label="Back"
        >
          ←
        </button>

        <div className="min-w-0 flex-1">
          <div className="truncate text-base font-semibold text-gray-900">{title}</div>
          <div className="truncate text-xs text-gray-600">
            Discover societies • events • collabs
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/leaderboard" aria-label="Leaderboard">
            <IconButton title="Leaderboard">🏆</IconButton>
          </Link>
          <Link to="/notifications" aria-label="Notifications">
            <div className="relative">
              <IconButton title="Notifications">
                <Bell size={18} />
              </IconButton>
              {hasUnread ? (
                <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-600 ring-2 ring-[#FAF7F2]" />
              ) : null}
            </div>
          </Link>
          <Link to="/marketplace" aria-label="Marketplace">
            <IconButton title="Marketplace">🛍️</IconButton>
          </Link>
        </div>
      </div>
    </div>
  );
}

