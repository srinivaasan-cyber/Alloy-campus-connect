import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { Button } from "../components/ui/Button";
import { ProgressBar } from "../components/ui/ProgressBar";
import SocietyCard from "../components/cards/SocietyCard";
import ToastComponent from "../components/Toast";
import { useToast } from "../hooks/useToast";
import BadgeCardComponent from "../components/BadgeCard";
import ActivityTimelineItemComponent from "../components/ActivityTimelineItem";
import { computeEarnedBadges } from "../utils/badges";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useSocieties } from "../hooks/useSocieties";
import { useEvents } from "../hooks/useEvents";
import { useCollaborations } from "../hooks/useCollaborations";
import { useMarketplace } from "../hooks/useMarketplace";

export default function ProfilePage() {
  const { toast, showToast, dismiss } = useToast();
  const { user, loading } = useCurrentUser();
  const { societies } = useSocieties();
  const { events } = useEvents();
  const { collaborations } = useCollaborations();
  const { items: marketplaceItems } = useMarketplace();

  if (loading || !user) {
    return <div className="py-8 text-center text-sm text-gray-600">Loading profile...</div>;
  }

  const initials = useMemo(() => {
    const parts = user.name.split(" ").filter(Boolean);
    const first = parts[0]?.[0] ?? "";
    const second = parts[1]?.[0] ?? "";
    return (first + second).toUpperCase().slice(0, 2);
  }, []);

  const activityLabel =
    user.activityScore >= 80 ? "Active Contributor" : user.activityScore >= 50 ? "Active Member" : "Getting started";

  const earnedBadges = useMemo(
    () => computeEarnedBadges(user, events, collaborations),
    [user, events, collaborations],
  );

  const timelineRef = useRef<HTMLDivElement | null>(null);

  const history = useMemo(() => {
    return [...user.eventHistory].sort((a, b) => b.date.toMillis() - a.date.toMillis());
  }, [user]);

  const uniqueEventsCount = useMemo(() => new Set(history.map((h) => h.eventId)).size, [history]);
  const rolesCount = history.length;
  const societiesCount = user.joinedSocietyIds.length;

  const joinedSocieties = useMemo(
    () => societies.filter((s) => user.joinedSocietyIds.includes(s.id)),
    [societies, user.joinedSocietyIds],
  );

  const myListings = useMemo(
    () => marketplaceItems.filter((m) => m.ownerType === "user" && m.ownerId === user.uid),
    [marketplaceItems, user.uid],
  );

  return (
    <div className="space-y-4 pb-8">
      {/* Section 1: Profile Header */}
      <Card className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-2xl font-extrabold text-gray-900">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-lg font-extrabold text-gray-900">{user.name}</div>
            <div className="mt-1 text-sm text-gray-600">{user.college} • {user.department}</div>
            <div className="mt-2 text-sm text-gray-600">{user.bio}</div>

            <div className="mt-3 flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold text-gray-600">{activityLabel}</div>
                <div className="mt-2">
                  <ProgressBar value={user.activityScore} max={100} tone="growth" />
                </div>
              </div>
              <div className="shrink-0 rounded-2xl border border-gray-200 bg-white px-3 py-2 shadow-sm">
                <div className="text-xs font-semibold text-gray-600">Credibility</div>
                <div className="mt-1 text-sm font-extrabold text-gray-900">⭐ {user.credibilityScore} / 100</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => showToast("info", "Edit profile UI demo")}>
            Edit Profile
          </Button>
          <Link to="/notifications" className="w-full">
            <Button className="w-full">Notifications</Button>
          </Link>
        </div>
      </Card>

      {/* Section 2: Badges & Achievements */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-gray-900">Badges & Achievements</div>
            <div className="mt-1 text-xs font-semibold text-gray-600">Tap a badge to see details</div>
          </div>
          <button
            type="button"
            onClick={() => timelineRef.current?.scrollIntoView({ behavior: "smooth" })}
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            Earn more badges →
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {["Builder 🔨", "Performer 🎤", "Contributor 🤝", "Organizer 📋", "Volunteer 🙋", "Startup 🚀"].map((l) => (
            <Chip key={l} className="bg-white border-gray-200 text-gray-700">
              {l}
            </Chip>
          ))}
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {earnedBadges.length ? (
            earnedBadges.map((b) => (
              <div key={b.id} className="w-48 shrink-0">
                <BadgeCardComponent badge={b} />
              </div>
            ))
          ) : (
            <div className="text-sm text-gray-600">No badges earned yet (mock).</div>
          )}
        </div>
      </Card>

      {/* Section 3: Activity Timeline */}
      <div ref={timelineRef}>
        <Card className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-gray-900">Your Journey</div>
              <div className="mt-1 text-xs font-semibold text-gray-600">
                {uniqueEventsCount} Events • {rolesCount} Roles • {societiesCount} Societies
              </div>
            </div>
            <Button
              variant="secondary"
              onClick={() => showToast("info", "Coming soon")}
            >
              Download Activity Report
            </Button>
          </div>

          <div className="mt-4 space-y-3">
            {history.length ? (
              history.map((p) => {
                const eventName = events.find((e) => e.id === p.eventId)?.title ?? "Event";
                return (
                  <ActivityTimelineItemComponent
                    key={`${p.eventId}-${p.date.toMillis()}`}
                    participation={p}
                    eventName={eventName}
                  />
                );
              })
            ) : (
              <div className="text-sm text-gray-600">No activity yet.</div>
            )}
          </div>
        </Card>
      </div>

      {/* Section 4: My Societies */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold text-gray-900">My Societies</div>
          <Link to="/societies" className="text-xs font-semibold text-gray-600 hover:underline">
            Browse →
          </Link>
        </div>
        <div className="mt-3 space-y-3">
          {joinedSocieties.map((s) => (
            <SocietyCard key={s.id} society={s} />
          ))}
        </div>
      </div>

      {/* Section 5: My Listings */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-gray-900">My Listings</div>
            <div className="mt-1 text-xs font-semibold text-gray-600">Marketplace & rentals you posted</div>
          </div>
          <Link to="/marketplace/create">
            <Button>List Equipment</Button>
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {myListings.length ? (
            myListings.map((it) => (
              <div key={it.id} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-50 text-2xl">
                  {it.emoji ?? (it.type === "rental" ? "📦" : "🛍️")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-extrabold text-gray-900">{it.title}</div>
                  <div className="mt-1 text-xs font-semibold text-gray-600">
                    {it.type === "rental" ? `₹${it.price} / day` : `₹${it.price}`}
                  </div>
                </div>
                <Button variant="secondary" onClick={() => showToast("info", "Management UI stub")}>
                  Manage
                </Button>
              </div>
            ))
          ) : (
            <div className="text-sm text-gray-600">You haven&apos;t listed anything yet.</div>
          )}
        </div>
      </Card>

      <ToastComponent toast={toast} onClose={dismiss} />
    </div>
  );
}

