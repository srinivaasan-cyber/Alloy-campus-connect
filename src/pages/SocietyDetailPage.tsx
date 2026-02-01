import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import EventCard from "../components/cards/EventCard";
import { events, societies } from "../data";
import { accentBg, accentText } from "../utils/accent";
import { cn } from "../utils/cn";

type Tab = "About" | "Events" | "Members";

export default function SocietyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const society = useMemo(() => societies.find((s) => s.id === id), [id]);
  const [joined, setJoined] = useState(false);
  const [tab, setTab] = useState<Tab>("About");

  const societyEvents = useMemo(() => {
    if (!society) return [];
    return events.filter((e) => e.societyId === society.id);
  }, [society]);

  if (!society) {
    return (
      <Card className="p-4">
        <div className="text-sm font-semibold text-zinc-50">Society not found</div>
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
            <div className="text-lg font-extrabold text-zinc-50">{society.name}</div>
            <div className="mt-1 text-sm text-zinc-300">{society.description}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip className={cn("ring-1", accentBg(society.accent), accentText(society.accent))}>
                {society.category}
              </Chip>
              <Chip>{society.membersCount} members</Chip>
              <Chip>{society.points} points</Chip>
            </div>
          </div>
          <Button
            onClick={() => setJoined((v) => !v)}
            variant={joined ? "secondary" : "primary"}
          >
            {joined ? "Joined (UI)" : "Join (UI)"}
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-2">
        {(["About", "Events", "Members"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold transition",
              tab === t ? "bg-white text-zinc-950" : "bg-white/5 text-zinc-100 hover:bg-white/10",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "About" ? (
        <Card className="p-4">
          <div className="text-sm font-semibold text-zinc-50">Highlights</div>
          <div className="mt-3 space-y-2">
            {society.highlights.map((h) => (
              <div key={h} className="flex items-center gap-2 text-sm text-zinc-200">
                <span className={cn("h-2 w-2 rounded-full", accentText(society.accent).replace("text", "bg"))} />
                <span>{h}</span>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Link
              to="/collaborations"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-zinc-100 hover:bg-white/10"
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
              <div className="text-sm font-semibold text-zinc-50">No upcoming events</div>
              <div className="mt-1 text-sm text-zinc-300">Check back soon.</div>
            </Card>
          )}
        </div>
      ) : null}

      {tab === "Members" ? (
        <Card className="p-4">
          <div className="text-sm font-semibold text-zinc-50">Members (mock)</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-3"
              >
                <div className="text-2xl">🙂</div>
                <div className="mt-1 text-xs font-semibold text-zinc-200">
                  Member {i + 1}
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : null}
    </div>
  );
}

