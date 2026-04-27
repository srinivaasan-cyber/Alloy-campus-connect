import { Link } from "react-router-dom";
import FeedPostCard from "../components/cards/FeedPostCard";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import { feedPosts } from "../data";
import { accentBg, accentText } from "../utils/accent";
import { cn } from "../utils/cn";
import CampaignCard from "../components/CampaignCard";
import { useSocieties } from "../hooks/useSocieties";
import { useEvents } from "../hooks/useEvents";
import { useCollaborations } from "../hooks/useCollaborations";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useEffect, useState } from "react";
import type { MarketingCampaign } from "../types";
import { getAllCampaigns } from "../lib/firestore";

export default function HomePage() {
  const { societies } = useSocieties();
  const { events } = useEvents();
  const { collaborations } = useCollaborations();
  const { user } = useCurrentUser();
  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>([]);

  useEffect(() => {
    const run = async () => {
      try {
        setCampaigns(await getAllCampaigns());
      } catch {
        setCampaigns([]);
      }
    };
    void run();
  }, []);

  if (!user) return <div className="py-8 text-center text-sm text-gray-600">Loading home...</div>;
  const upcoming = events.slice(0, 2).map((e) => ({
    event: e,
    society: societies.find((s) => s.id === e.societyId)!,
  }));

  const trending = [...societies]
    .sort((a, b) => b.points + b.weeklyJoins * 6 - (a.points + a.weeklyJoins * 6))
    .slice(0, 5);

  const personalizedJoinCount = trending.reduce((sum, s) => sum + s.weeklyJoins, 0);

  const interestKeywords: string[] = [];
  for (const i of user.interests) {
    const v = i.toLowerCase();
    if (v.includes("hack")) interestKeywords.push("hack", "hackathon", "hackathons");
    else if (v.includes("ai") || v.includes("ml")) interestKeywords.push("ai", "ml");
    else if (v.includes("design")) interestKeywords.push("design", "ui", "ux");
    else if (v.includes("startup")) interestKeywords.push("startup", "startups", "pitch", "case");
    else if (v.includes("volunteer")) interestKeywords.push("volunteer", "community", "events");
    else interestKeywords.push(v);
  }

  const matchesByKeywords = (text: string) =>
    interestKeywords.some((k) => k && text.toLowerCase().includes(k.toLowerCase()));

  const interestCategories = new Set<string>();
  if (user.interests.some((i) => i.toLowerCase().includes("hack") || i.toLowerCase().includes("ai")))
    interestCategories.add("Tech");
  if (user.interests.some((i) => i.toLowerCase().includes("design"))) interestCategories.add("Cultural");
  if (user.interests.some((i) => i.toLowerCase().includes("startu"))) interestCategories.add("Academic");
  if (user.interests.some((i) => i.toLowerCase().includes("volunteer"))) interestCategories.add("Community");

  const societySuggestions = societies.filter((s) => interestCategories.has(s.category)).slice(0, 2);
  const eventSuggestions = events
    .filter((e) => interestCategories.has(e.category) || matchesByKeywords(e.title) || e.tags.some((t) => matchesByKeywords(t)))
    .slice(0, 2);
  const collabSuggestions = collaborations
    .filter((c) => c.skillTags.some((t) => matchesByKeywords(t)) || matchesByKeywords(c.title))
    .slice(0, 1);

  const upcomingEvents = events.filter((e) => e.status === "upcoming");
  const startupSlotSuggestions = upcomingEvents
    .flatMap((e) => e.startupSlots.map((slot) => ({ e, slot })))
    .slice(0, 2);

  const forYouSuggestions = [
    ...societySuggestions.map((s) => ({
      key: `soc-${s.id}`,
      to: `/society/${s.id}`,
      icon: "🧩",
      type: "Society suggestion",
      title: s.name,
      badge: `People like you joined this (${s.weeklyJoins}+ this week)`,
    })),
    ...eventSuggestions.map((e) => ({
      key: `evt-${e.id}`,
      to: `/event/${e.id}`,
      icon: "📅",
      type: "Event suggestion",
      title: e.title,
      badge: e.urgency ? e.urgency : "Starting soon",
    })),
    ...collabSuggestions.map((c) => ({
      key: `col-${c.id}`,
      to: `/collaborations?tab=find`,
      icon: "🤝",
      type: "Collab suggestion",
      title: c.title,
      badge: `${Math.max(2, c.applicants.length + 2)} of your batch applied`,
    })),
    ...startupSlotSuggestions.map(({ e, slot }) => ({
      key: `slot-${slot.id}`,
      to: `/collaborations?tab=opportunities`,
      icon: "🚀",
      type: "Startup slot",
      title: slot.title,
      badge: typeof slot.fee === "number" && slot.fee > 0 ? `Keep ₹${slot.fee}` : slot.revenueShare ? `Keep ${slot.revenueShare}%` : "Pitch opportunity",
    })),
  ].slice(0, 8);

  const activeCampaigns = campaigns.filter(
    (c) => c.status === "active" && (c.type === "featured_event" || c.type === "countdown"),
  );

  return (
    <div className="space-y-5">
      <Card className="p-4 bg-gradient-to-br from-blue-600/10 via-teal-500/10 to-violet-600/10">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-base font-extrabold text-gray-900">
              Find something happening today
            </div>
            <div className="mt-1 text-sm text-gray-600">
              RSVP fast — spots can fill up.
            </div>
          </div>
          <Link
            to="/events"
            className="shrink-0 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-blue-700 active:scale-[0.98]"
          >
            View events →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <Link to="/events" className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm hover:bg-gray-50">
            <div className="text-xl text-blue-600">📅</div>
            <div className="mt-2 text-xs font-semibold text-gray-900">RSVP</div>
            <div className="mt-0.5 text-[11px] text-gray-600">Starting soon</div>
          </Link>
          <Link
            to="/societies"
            className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm hover:bg-gray-50"
          >
            <div className="text-xl text-emerald-600">🧩</div>
            <div className="mt-2 text-xs font-semibold text-gray-900">Join</div>
            <div className="mt-0.5 text-[11px] text-gray-600">Trending clubs</div>
          </Link>
          <Link
            to="/collaborations"
            className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm hover:bg-gray-50"
          >
            <div className="text-xl text-teal-600">🤝</div>
            <div className="mt-2 text-xs font-semibold text-gray-900">Collab</div>
            <div className="mt-0.5 text-[11px] text-gray-600">Find a squad</div>
          </Link>
        </div>
      </Card>

      {/* For You */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-gray-900">Based on your interests</div>
            <div className="mt-1 text-xs font-semibold text-gray-600">Suggestions curated from your profile (client-side)</div>
          </div>
          <Link to="/collaborations" className="text-xs font-semibold text-gray-600 hover:underline">
            Explore →
          </Link>
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {forYouSuggestions.length ? (
            forYouSuggestions.map((s) => (
              <Link key={s.key} to={s.to} className="shrink-0 w-52">
                <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-2xl">{s.icon}</div>
                    <Chip className="bg-blue-50 text-blue-800 border-blue-200">{s.type}</Chip>
                  </div>
                  <div className="mt-3 text-sm font-extrabold text-gray-900">{s.title}</div>
                  <div className="mt-2 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-800 border border-emerald-200">
                    {s.badge}
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="text-sm text-gray-600">No suggestions yet — try updating interests.</div>
          )}
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-900">Today on campus</div>
            <div className="mt-1 text-xs text-gray-600">
              Quick actions to keep you moving.
            </div>
          </div>
          <Link
            to="/notifications"
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-900 shadow-sm hover:bg-gray-50"
          >
            Updates →
          </Link>
        </div>

        <div className="mt-4 grid gap-3">
          <Link to="/events">
            <div className="rounded-2xl border border-gray-200 bg-orange-500/10 p-3 shadow-sm hover:bg-orange-500/12">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-gray-900">
                  🔥 Starting soon: {events[0]?.title}
                </div>
                <span className="rounded-full bg-orange-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm">
                  Starting soon
                </span>
              </div>
              <div className="mt-1 text-xs text-gray-600">Tap to RSVP quickly</div>
            </div>
          </Link>
          <Link to="/collaborations">
            <div className="rounded-2xl border border-gray-200 bg-teal-500/10 p-3 shadow-sm hover:bg-teal-500/12">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-gray-900">🤝 3 collabs matching you</div>
                <span className="rounded-full bg-teal-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm">
                  Hot
                </span>
              </div>
              <div className="mt-1 text-xs text-gray-600">Find a squad in minutes</div>
            </div>
          </Link>
          <Link to="/societies">
            <div className="rounded-2xl border border-gray-200 bg-emerald-500/10 p-3 shadow-sm hover:bg-emerald-500/12">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-gray-900">
                  🧩 People like you joined {personalizedJoinCount}+ this week
                </div>
                <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm">
                  Trending
                </span>
              </div>
              <div className="mt-1 text-xs text-gray-600">
                Based on your profile: {user.department}
              </div>
            </div>
          </Link>
        </div>
      </Card>

      <Card className="p-4 bg-gradient-to-br from-violet-600/10 via-white to-teal-500/10">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-900">
              What’s trending today
            </div>
            <div className="mt-1 text-xs text-gray-600">
              People like you joined these this week.
            </div>
          </div>
          <Link
            to="/societies"
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-900 shadow-sm hover:bg-gray-50"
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
                <div className="mt-2 truncate text-xs font-semibold text-gray-900">
                  {s.name}
                </div>
                <div className={cn("mt-1 text-[11px] font-semibold", accentText(s.accent))}>
                  {s.category}
                </div>
                <div className="mt-2 text-[11px] font-semibold text-gray-600">
                  +{s.weeklyJoins} this week
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Card>

      {/* Active Campaigns */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-gray-900">Happening now</div>
            <div className="mt-1 text-xs font-semibold text-gray-600">Active marketing campaigns</div>
          </div>
          <Link to="/collaborations?tab=marketing" className="text-xs font-semibold text-gray-600 hover:underline">
            View all →
          </Link>
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {activeCampaigns.slice(0, 3).map((c) => (
            <div key={c.id} className="w-80 shrink-0">
              <CampaignCard campaign={c} />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold text-gray-900">Upcoming</div>
          <Link to="/events" className="text-xs font-semibold text-gray-600 hover:underline">
            See all
          </Link>
        </div>
        <div className="mt-3 grid gap-3">
          {upcoming.map(({ event, society }) => (
            <Link key={event.id} to={`/event/${event.id}`}>
              <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <PlaceholderMedia
                    emoji={event.bannerEmoji}
                    accent={event.accent}
                    className="h-14 w-14"
                    label={event.dateLabel}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-gray-900">
                      {event.title}
                    </div>
                    <div className="truncate text-xs text-gray-600">
                      {society.name} • {event.timeLabel}
                    </div>
                    <div className="mt-2 flex gap-2">
                      <Chip className={cn("ring-1", accentBg(event.accent), accentText(event.accent))}>
                        {event.location}
                      </Chip>
                      {event.urgency ? (
                        <Chip className="bg-orange-600 text-white border border-orange-600">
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
        <div className="text-sm font-semibold text-gray-900">Feed</div>
        <Link to="/collaborations" className="text-xs font-semibold text-gray-600 hover:underline">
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

