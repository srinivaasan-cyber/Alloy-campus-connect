import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { campaigns, events, societies } from "../data";
import { cn } from "../utils/cn";

export default function CampaignDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast, dismiss } = useToast();

  const campaign = useMemo(() => campaigns.find((c) => c.id === id), [id]);

  const society = campaign ? societies.find((s) => s.id === campaign.societyId) : undefined;
  const event = useMemo(
    () => (campaign?.eventId ? events.find((e) => e.id === campaign.eventId) : undefined),
    [campaign],
  );

  if (!campaign) {
    return (
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Campaign not found</div>
        <div className="mt-3">
          <Button onClick={() => navigate("/collaborations?tab=marketing")}>Back</Button>
        </div>
        <Toast toast={toast} onClose={dismiss} />
      </Card>
    );
  }

  const ctr = campaign.impressions ? Math.round((campaign.clicks / campaign.impressions) * 1000) / 10 : 0;

  const typeChip =
    campaign.type === "featured_event"
      ? "bg-violet-100 text-violet-800 border-violet-200"
      : campaign.type === "countdown"
        ? "bg-blue-100 text-blue-800 border-blue-200"
        : campaign.type === "poll"
          ? "bg-emerald-100 text-emerald-800 border-emerald-200"
          : campaign.type === "highlight"
            ? "bg-amber-100 text-amber-800 border-amber-200"
            : "bg-gray-100 text-gray-700 border-gray-200";

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Campaign</div>
            <div className="mt-2 text-lg font-extrabold text-gray-900">{campaign.title}</div>
            <div className="mt-1 text-sm text-gray-600">
              {society?.name ?? "Society"} • {campaign.status}
            </div>
          </div>
          <Button variant="secondary" onClick={() => navigate(-1)}>
            Back
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Chip className={cn("rounded-full border px-2.5 py-1 text-xs font-extrabold", typeChip)}>
            {campaign.type.replace("_", " ")}
          </Chip>
          <Chip className="bg-white border-gray-200 text-gray-700">
            Impressions: {campaign.impressions.toLocaleString()}
          </Chip>
          <Chip className="bg-white border-gray-200 text-gray-700">
            Clicks: {campaign.clicks.toLocaleString()}
          </Chip>
          <Chip className="bg-teal-50 border border-teal-200 text-teal-800">
            CTR: {ctr}%
          </Chip>
        </div>
      </Card>

      {event ? (
        <Card className="p-4">
          <div className="text-sm font-semibold text-gray-900">Linked event</div>
          <div className="mt-2 text-sm font-extrabold text-gray-800">{event.title}</div>
          <div className="mt-1 text-sm text-gray-600">
            {event.dateLabel ? `${event.dateLabel}${event.timeLabel ? ` • ${event.timeLabel}` : ""}` : ""}
          </div>
        </Card>
      ) : null}

      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Campaign copy</div>
        <div className="mt-2 text-sm text-gray-600 whitespace-pre-wrap">{campaign.content}</div>
      </Card>

      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Target audience</div>
        <div className="mt-3">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Interests</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {campaign.targetInterests.map((i) => (
              <Chip key={i} className="bg-white border-gray-200 text-gray-700">
                {i}
              </Chip>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Departments</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {campaign.targetDepartments.map((d) => (
              <Chip key={d} className="bg-white border-gray-200 text-gray-700">
                {d}
              </Chip>
            ))}
          </div>
        </div>
      </Card>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

