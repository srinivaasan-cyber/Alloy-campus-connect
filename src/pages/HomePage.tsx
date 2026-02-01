import { Link } from "react-router-dom";
import FeedPostCard from "../components/cards/FeedPostCard";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import { events, feedPosts, mockUser, societies } from "../data";
import { accentBg, accentText } from "../utils/accent";
import { cn } from "../utils/cn";

export default function HomePage() {
  const upcoming = events.slice(0, 2).map((e) => ({
    event: e,
    society: societies.find((s) => s.id === e.societyId)!,
  }));

  const trending = [...societies]
    .sort((a, b) => b.points + b.weeklyJoins * 6 - (a.points + a.weeklyJoins * 6))
    .slice(0, 5);

  const personalizedJoinCount = trending.reduce((sum, s) => sum + s.weeklyJoins, 0);

  return (
    <div className="space-y-5">
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-base font-extrabold text-zinc-50">
              Find something happening today
            </div>
            <div className="mt-1 text-sm text-zinc-300">
              RSVP fast — spots can fill up.
            </div>
          </div>
          <Link
            to="/events"
            className="shrink-0 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-zinc-950 shadow-[0_12px_26px_-18px_rgba(255,255,255,0.35)] hover:bg-white/90 active:scale-[0.98]"
          >
            View events →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <Link to="/events" className="rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
            <div className="text-xl">📅</div>
            <div className="mt-2 text-xs font-semibold text-zinc-50">RSVP</div>
            <div className="mt-0.5 text-[11px] text-zinc-400">Starting soon</div>
          </Link>
          <Link
            to="/societies"
            className="rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10"
          >
            <div className="text-xl">🧩</div>
            <div className="mt-2 text-xs font-semibold text-zinc-50">Join</div>
            <div className="mt-0.5 text-[11px] text-zinc-400">Trending clubs</div>
          </Link>
          <Link
            to="/collaborations"
            className="rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10"
          >
            <div className="text-xl">🤝</div>
            <div className="mt-2 text-xs font-semibold text-zinc-50">Collab</div>
            <div className="mt-0.5 text-[11px] text-zinc-400">Find a squad</div>
          </Link>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-zinc-50">Today on campus</div>
            <div className="mt-1 text-xs text-zinc-400">
              Quick actions to keep you moving.
            </div>
          </div>
          <Link
            to="/notifications"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-100 hover:bg-white/10"
          >
            Updates →
          </Link>
        </div>

        <div className="mt-4 grid gap-3">
          <Link to="/events">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-zinc-50">
                  🔥 Starting soon: {events[0]?.title}
                </div>
                <span className="rounded-full border border-rose-400/20 bg-rose-500/15 px-2.5 py-1 text-xs font-bold text-rose-100">
                  Starting soon
                </span>
              </div>
              <div className="mt-1 text-xs text-zinc-400">Tap to RSVP quickly</div>
            </div>
          </Link>
          <Link to="/collaborations">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-zinc-50">🤝 3 collabs matching you</div>
                <span className="rounded-full border border-amber-400/20 bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-100">
                  Hot
                </span>
              </div>
              <div className="mt-1 text-xs text-zinc-400">Find a squad in minutes</div>
            </div>
          </Link>
          <Link to="/societies">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-zinc-50">
                  🧩 People like you joined {personalizedJoinCount}+ this week
                </div>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-100">
                  Trending
                </span>
              </div>
              <div className="mt-1 text-xs text-zinc-400">
                Based on your profile: {mockUser.major}
              </div>
            </div>
          </Link>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-zinc-50">
              What’s trending today
            </div>
            <div className="mt-1 text-xs text-zinc-400">
              People like you joined these this week.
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
          {trending.map((s) => (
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
                <div className="mt-2 text-[11px] font-semibold text-zinc-200">
                  +{s.weeklyJoins} this week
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
                      {event.urgency ? (
                        <Chip className="border border-rose-400/20 bg-rose-500/15 text-rose-100">
                          {event.urgency}
                        </Chip>
                      ) : null}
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

