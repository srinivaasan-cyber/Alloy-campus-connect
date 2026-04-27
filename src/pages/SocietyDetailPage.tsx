import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import EventCard from "../components/cards/EventCard";
import { accentBg, accentText } from "../utils/accent";
import { cn } from "../utils/cn";
import SponsorshipCard from "../components/SponsorshipCard";
import { useSociety } from "../hooks/useSociety";
import { useEvents } from "../hooks/useEvents";
import { useSponsorships } from "../hooks/useSponsorships";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { arrayRemove, arrayUnion, doc, updateDoc } from "firebase/firestore";
import { db } from "../components/firebase";

type Tab = "About" | "Events" | "Members" | "Sponsors";

export default function SocietyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { society, loading } = useSociety(id);
  const { events } = useEvents();
  const { sponsorships } = useSponsorships(id);
  const { user } = useCurrentUser();
  const [joined, setJoined] = useState(false);
  const [tab, setTab] = useState<Tab>("About");

  const societyEvents = useMemo(() => {
    if (!society) return [];
    return events.filter((e) => e.societyId === society.id);
  }, [society]);

  if (loading) {
    return <div className="flex justify-center py-8 text-sm text-gray-600">Loading society...</div>;
  }

  if (!society) {
    return (
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Society not found</div>
        <div className="mt-2">
          <Button onClick={() => navigate("/societies")}>Back to societies</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <PlaceholderMedia
        emoji={society.coverEmoji}
        accent={society.accent}
        className="h-36 w-full"
        label={society.tagline}
      />

      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-lg font-extrabold text-gray-900">{society.name}</div>
            <div className="mt-1 text-sm text-gray-600">{society.description}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip className={cn("ring-1", accentBg(society.accent), accentText(society.accent))}>
                {society.category}
              </Chip>
              <Chip>{society.membersCount} members</Chip>
              <Chip>{society.points} points</Chip>
            </div>
          </div>
          <Button
            onClick={async () => {
              if (!user) return;
              const next = !joined;
              setJoined(next);
              try {
                await updateDoc(doc(db, "societies", society.id), {
                  memberIds: next ? arrayUnion(user.uid) : arrayRemove(user.uid),
                });
                await updateDoc(doc(db, "users", user.uid), {
                  joinedSocietyIds: next ? arrayUnion(society.id) : arrayRemove(society.id),
                });
              } catch {
                setJoined(!next);
              }
            }}
            variant={joined ? "secondary" : "primary"}
          >
            {joined ? "Joined (UI)" : "Join (UI)"}
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-2">
        {(["About", "Events", "Members", "Sponsors"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50",
              tab === t ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700" : "",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "About" ? (
        <Card className="p-4">
          <div className="text-sm font-semibold text-gray-900">Highlights</div>
          <div className="mt-3 space-y-2">
            {society.highlights.map((h) => (
              <div key={h} className="flex items-center gap-2 text-sm text-gray-600">
                <span className={cn("h-2 w-2 rounded-full", accentText(society.accent).replace("text", "bg"))} />
                <span>{h}</span>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Link
              to="/collaborations"
              className="inline-flex w-full items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50"
            >
              Find collaboration posts →
            </Link>
          </div>
        </Card>
      ) : null}

      {tab === "Events" ? (
        <div className="space-y-3">
          {societyEvents.length ? (
            societyEvents.map((e) => <EventCard key={e.id} event={e} society={society} />)
          ) : (
            <Card className="p-4">
              <div className="text-sm font-semibold text-gray-900">No upcoming events</div>
              <div className="mt-1 text-sm text-gray-600">Check back soon.</div>
            </Card>
          )}
        </div>
      ) : null}

      {tab === "Members" ? (
        <Card className="p-4">
          <div className="text-sm font-semibold text-gray-900">Members (mock)</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-3 shadow-sm"
              >
                <div className="text-2xl">🙂</div>
                <div className="mt-1 text-xs font-semibold text-gray-600">
                  Member {i + 1}
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      {tab === "Sponsors" ? (
        <div className="space-y-3">
          {user && society.adminIds.includes(user.uid) ? (
            <div className="flex items-center justify-between gap-3">
              <Link
                to="/collaborations?tab=sponsorships"
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Manage Sponsorships →
              </Link>
              <Chip className="bg-green-50 text-green-800 border-green-200">Admin</Chip>
            </div>
          ) : (
            <div className="text-xs font-semibold text-gray-500">Sponsorships for this society</div>
          )}

          {(() => {
            const visible = sponsorships.filter(
              (sp) =>
                sp.societyId === society.id &&
                (sp.status === "confirmed" || sp.status === "proposed" || sp.status === "negotiating"),
            );

            if (!visible.length) {
              return (
                <Card className="p-4">
                  <div className="text-sm font-semibold text-gray-900">No sponsors yet</div>
                  <div className="mt-1 text-sm text-gray-600">Become a sponsor to be featured.</div>
                </Card>
              );
            }

            return (
              <div className="space-y-3">
                {visible.map((sp) => (
                  <SponsorshipCard key={sp.id} sponsorship={sp} />
                ))}

                <Card className="p-4">
                  <div className="text-sm font-semibold text-gray-900">Want to sponsor this society?</div>
                  <div className="mt-1 text-sm text-gray-600">Tell us the deal details and we&apos;ll follow up.</div>
                  <div className="mt-4">
                    <Link to={`/sponsorships/create?societyId=${society.id}`}>
                      <Button className="w-full">Become a Sponsor</Button>
                    </Link>
                  </div>
                </Card>
              </div>
            );
          })()}
        </div>
      ) : null}
    </div>
  );
}

