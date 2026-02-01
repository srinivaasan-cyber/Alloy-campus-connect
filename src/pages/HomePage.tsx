import { Link } from "react-router-dom";
import FeedPostCard from "../components/cards/FeedPostCard";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import { events, feedPosts, societies } from "../data";
import { accentBg, accentText } from "../utils/accent";
import { cn } from "../utils/cn";

export default function HomePage() {
  const upcoming = events.slice(0, 2).map((e) => ({
    event: e,
    society: societies.find((s) => s.id === e.societyId)!,
  }));

  return (
    <div className="space-y-5">
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-zinc-50">
              What’s trending today
            </div>
            <div className="mt-1 text-xs text-zinc-400">
              Quick picks to jump into the vibe.
            </div>
          </div>
          <Link
            to="/societies"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-100 hover:bg-white/10"
          >
            Explore →
          </Link>
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {societies.map((s) => (
            <Link
              key={s.id}
              to={`/society/${s.id}`}
              className="shrink-0"
            >
              <div className={cn("w-28 rounded-2xl p-3 ring-1", accentBg(s.accent))}>
                <div className="text-2xl">{s.coverEmoji}</div>
                <div className="mt-2 truncate text-xs font-semibold text-zinc-50">
                  {s.name}
                </div>
                <div className={cn("mt-1 text-[11px] font-semibold", accentText(s.accent))}>
                  {s.category}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold text-zinc-50">Upcoming</div>
          <Link to="/events" className="text-xs font-semibold text-zinc-300 hover:underline">
            See all
          </Link>
        </div>
        <div className="mt-3 grid gap-3">
          {upcoming.map(({ event, society }) => (
            <Link key={event.id} to={`/event/${event.id}`}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center gap-3">
                  <PlaceholderMedia
                    emoji={event.bannerEmoji}
                    accent={event.accent}
                    className="h-14 w-14"
                    label={event.dateLabel}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-zinc-50">
                      {event.title}
                    </div>
                    <div className="truncate text-xs text-zinc-400">
                      {society.name} • {event.timeLabel}
                    </div>
                    <div className="mt-2 flex gap-2">
                      <Chip className={cn("ring-1", accentBg(event.accent), accentText(event.accent))}>
                        {event.location}
                      </Chip>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-zinc-50">Feed</div>
        <Link to="/collaborations" className="text-xs font-semibold text-zinc-300 hover:underline">
          Collabs →
        </Link>
      </div>

      <div className="space-y-4">
        {feedPosts.map((p) => {
          const society = societies.find((s) => s.id === p.societyId)!;
          return <FeedPostCard key={p.id} post={p} society={society} />;
        })}
      </div>
    </div>
  );
}

