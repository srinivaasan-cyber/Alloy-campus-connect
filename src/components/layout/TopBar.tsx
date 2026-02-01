import { useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IconButton } from "../ui/IconButton";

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

  return (
    <div className="sticky top-0 z-30 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-100 hover:bg-white/10 active:scale-[0.98]"
          aria-label="Back"
        >
          ←
        </button>

        <div className="min-w-0 flex-1">
          <div className="truncate text-base font-semibold text-zinc-50">{title}</div>
          <div className="truncate text-xs text-zinc-400">
            Discover societies • events • collabs
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/leaderboard" aria-label="Leaderboard">
            <IconButton title="Leaderboard">🏆</IconButton>
          </Link>
          <Link to="/notifications" aria-label="Notifications">
            <IconButton title="Notifications">🔔</IconButton>
          </Link>
          <Link to="/marketplace" aria-label="Marketplace">
            <IconButton title="Marketplace">🛍️</IconButton>
          </Link>
        </div>
      </div>
    </div>
  );
}

