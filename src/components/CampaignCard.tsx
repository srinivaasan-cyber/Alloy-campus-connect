import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { MarketingCampaign } from "../types";
import { events, societies } from "../data";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";
import { Button } from "./ui/Button";
import { PlaceholderMedia } from "./ui/PlaceholderMedia";
import CountdownTimer from "./CountdownTimer";
import { cn } from "../utils/cn";

const defaultPollOptions = ["More events", "More workshops", "More volunteering", "Better mentorship"];

export default function CampaignCard({ campaign }: { campaign: MarketingCampaign }) {
  const event = useMemo(() => (campaign.eventId ? events.find((e) => e.id === campaign.eventId) : undefined), [
    campaign.eventId,
  ]);
  const society = useMemo(
    () => societies.find((s) => s.id === campaign.societyId),
    [campaign.societyId],
  );

  const [remindMe, setRemindMe] = useState(false);

  const [pollSelection, setPollSelection] = useState<number | null>(null);
  const [votes, setVotes] = useState<number[]>([34, 22, 44, 0]);

  const totalVotes = votes.reduce((sum, n) => sum + n, 0) || 1;

  const pollOptions = defaultPollOptions;

  if (campaign.type === "featured_event") {
    return (
      <Card className="p-4">
        <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-violet-500/10 via-white to-teal-500/10">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-gray-900">{campaign.title}</div>
              <span className="shrink-0 rounded-full bg-violet-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm">
                Featured
              </span>
            </div>

            {event ? (
              <div className="mt-3 flex items-center gap-3">
                <PlaceholderMedia
                  emoji={event.bannerEmoji ?? "🎉"}
                  accent={event.accent ?? society?.accent ?? "cyan"}
                  className="h-16 w-16 ring-1"
                  label={event.dateLabel}
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-extrabold text-gray-900">{event.title}</div>
                  <div className="mt-1 truncate text-xs text-gray-600">
                    {event.location}
                    {event.timeLabel ? ` • ${event.timeLabel}` : ""}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-3 text-sm text-gray-600">Featured event (mock)</div>
            )}

            <div className="mt-4">
              {event ? (
                <Link to={`/event/${event.id}`}>
                  <Button className="w-full">RSVP</Button>
                </Link>
              ) : (
                <Button disabled className="w-full">
                  RSVP
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (campaign.type === "countdown") {
    const targetDate = campaign.endDate.toDate();
    return (
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-gray-900">{campaign.title}</div>
            {event ? (
              <div className="mt-1 text-xs font-semibold text-gray-600">
                {event.title} • {event.location}
              </div>
            ) : null}
          </div>
          <Chip className="bg-blue-50 text-blue-800 border-blue-200">Countdown</Chip>
        </div>

        <div className="mt-4">
          <CountdownTimer targetDate={targetDate} />
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            className={cn(
              "flex-1 rounded-xl border px-3 py-2 text-sm font-semibold transition active:scale-[0.98]",
              remindMe
                ? "border-teal-600 bg-teal-600 text-white"
                : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50",
            )}
            onClick={() => setRemindMe((v) => !v)}
          >
            {remindMe ? "Reminded ✓" : "Remind Me"}
          </button>
          <Link to={event ? `/event/${event.id}` : "/events"} className="shrink-0">
            <Button variant="secondary">Open</Button>
          </Link>
        </div>
      </Card>
    );
  }

  if (campaign.type === "poll") {
    return (
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-gray-900">{campaign.title}</div>
            <div className="mt-1 text-sm text-gray-600">{campaign.content}</div>
          </div>
          <Chip className="bg-emerald-50 text-emerald-800 border-emerald-200">Poll</Chip>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {pollOptions.map((opt, idx) => {
            const selected = pollSelection === idx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  if (pollSelection !== null) return;
                  setPollSelection(idx);
                  setVotes((prev) => prev.map((v, i) => (i === idx ? v + 7 : v)));
                }}
                className={cn(
                  "rounded-xl border px-3 py-2 text-xs font-extrabold transition active:scale-[0.98]",
                  selected
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : pollSelection === null
                      ? "border-gray-200 bg-white text-gray-900 hover:bg-gray-50"
                      : "border-gray-200 bg-white text-gray-900",
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          {pollSelection === null ? (
            <div className="text-xs font-semibold text-gray-500">Tap an option to vote.</div>
          ) : (
            <div className="space-y-2">
              {pollOptions.map((opt, idx) => {
                const pct = Math.round((votes[idx] / totalVotes) * 100);
                return (
                  <div key={opt} className="flex items-center justify-between gap-3 text-xs font-semibold text-gray-700">
                    <span>{opt}</span>
                    <span className={cn("rounded-full px-2 py-1", idx === pollSelection ? "bg-blue-50 text-blue-800" : "bg-gray-100 text-gray-700")}>
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Card>
    );
  }

  // highlight / banner_ad
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-extrabold text-gray-900">{campaign.title}</div>
          <div className="mt-1 text-sm text-gray-600">{campaign.content}</div>
        </div>
        <Chip className="bg-violet-50 text-violet-800 border-violet-200">{society?.name ?? "Society"}</Chip>
      </div>
      <div className="mt-4">
        <Link to={`/society/${campaign.societyId}`}>
          <Button className="w-full">View Society</Button>
        </Link>
      </div>
    </Card>
  );
}

