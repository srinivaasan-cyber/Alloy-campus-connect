import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Chip } from "../components/ui/Chip";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { events, mockUser, societies } from "../data";
import type { MarketingCampaign } from "../types";
import { Timestamp } from "firebase/firestore";
import CampaignCard from "../components/CampaignCard";

const typeOptions: Array<[MarketingCampaign["type"], string]> = [
  ["featured_event", "Featured Event"],
  ["countdown", "Countdown"],
  ["poll", "Poll"],
  ["highlight", "Highlight"],
  ["banner_ad", "Banner Ad"],
];

const interestOptions = [
  "Hackathons",
  "AI/ML",
  "Design",
  "Startups",
  "Volunteering",
  "Music",
  "Photography",
  "Sustainability",
  "Sports",
  "Presentation",
  "Workshops",
];

const departmentOptions = ["Computer Science", "Arts", "Communication", "Community", "Any"];

const tsFromDateInput = (dateStr: string) => Timestamp.fromDate(new Date(`${dateStr}T00:00:00.000Z`));

export default function MarketingCampaignCreationPage() {
  const navigate = useNavigate();
  const { toast, showToast, dismiss } = useToast();

  const adminSocieties = useMemo(() => societies.filter((s) => s.adminIds.includes(mockUser.uid)), []);
  const defaultSocietyId = adminSocieties[0]?.id ?? "s1";

  const [societyId] = useState<string>(defaultSocietyId);

  const [type, setType] = useState<MarketingCampaign["type"]>("featured_event");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [eventId, setEventId] = useState<string>("");

  const upcomingEvents = useMemo(() => events.filter((e) => e.status === "upcoming"), []);

  const [targetInterests, setTargetInterests] = useState<string[]>([]);
  const [targetDepartments, setTargetDepartments] = useState<string[]>([]);

  const today = new Date();
  const inDays = (d: number) => {
    const x = new Date(today.getTime() + d * 24 * 3600 * 1000);
    const y = x.getUTCFullYear();
    const m = String(x.getUTCMonth() + 1).padStart(2, "0");
    const day = String(x.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const [startDateStr, setStartDateStr] = useState(inDays(3));
  const [endDateStr, setEndDateStr] = useState(inDays(10));

  const previewCampaign = useMemo<MarketingCampaign>(() => {
    const startDate = tsFromDateInput(startDateStr);
    const endDate = tsFromDateInput(endDateStr);
    const impressions = 3200 + targetInterests.length * 900 + targetDepartments.length * 350;
    const clicks = Math.round(impressions * 0.07);

    return {
      id: "preview",
      societyId,
      eventId: eventId || undefined,
      type,
      title: title || "Campaign Title",
      content: content || "Campaign copy will appear here. Keep it short, punchy, and actionable.",
      targetInterests,
      targetDepartments,
      startDate,
      endDate,
      impressions,
      clicks,
      status: "active",
      createdAt: Timestamp.fromDate(new Date()),
      coverImageUrl: undefined,
    };
  }, [content, endDateStr, eventId, startDateStr, societyId, targetDepartments, targetInterests, title, type]);

  const toggleChip = (arr: string[], setArr: (next: string[]) => void, v: string) => {
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  };

  const onSubmit = () => {
    if (title.trim().length < 3) {
      showToast("error", "Please enter a campaign title.");
      return;
    }
    if (content.trim().length < 10) {
      showToast("error", "Please add campaign copy.");
      return;
    }
    if (targetInterests.length === 0) {
      showToast("error", "Select at least 1 target interest.");
      return;
    }
    if (targetDepartments.length === 0) {
      showToast("error", "Select at least 1 target department.");
      return;
    }
    if (!startDateStr || !endDateStr) {
      showToast("error", "Select start and end dates.");
      return;
    }
    if (new Date(`${endDateStr}T00:00:00.000Z`).getTime() < new Date(`${startDateStr}T00:00:00.000Z`).getTime()) {
      showToast("error", "End date must be after start date.");
      return;
    }

    showToast("success", "Campaign launched!");
    navigate("/collaborations?tab=marketing", { replace: true });
  };

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Launch a Marketing Campaign</div>
        <div className="mt-1 text-sm text-gray-600">UI-only form with live preview (mock).</div>
      </Card>

      <Card className="p-4">
        <div className="space-y-4">
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Campaign type</div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {typeOptions.map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setType(k)}
                  className={
                    type === k
                      ? "rounded-xl border border-blue-600 bg-blue-600 px-3 py-2 text-xs font-extrabold text-white"
                      : "rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-extrabold text-gray-900 hover:bg-gray-50"
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</div>
            <div className="mt-2">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Featured: Ship Sprint" />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Content / copy</div>
            <div className="mt-2">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                placeholder="Write the campaign message..."
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Optional event link</div>
            <div className="mt-2">
              <select
                value={eventId}
                onChange={(e) => setEventId(e.target.value)}
                className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              >
                <option value="">No specific event</option>
                {upcomingEvents
                  .filter((e) => e.societyId === societyId)
                  .map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.title}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Target interests</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {interestOptions.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => toggleChip(targetInterests, setTargetInterests, v)}
                  className={
                    targetInterests.includes(v)
                      ? "rounded-full border border-blue-600 bg-blue-600 px-3 py-1 text-xs font-extrabold text-white"
                      : "rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-extrabold text-gray-900 hover:bg-gray-50"
                  }
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Target departments</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {departmentOptions.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => toggleChip(targetDepartments, setTargetDepartments, v)}
                  className={
                    targetDepartments.includes(v)
                      ? "rounded-full border border-teal-600 bg-teal-600 px-3 py-1 text-xs font-extrabold text-white"
                      : "rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-extrabold text-gray-900 hover:bg-gray-50"
                  }
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Start date</div>
              <div className="mt-2">
                <input
                  type="date"
                  value={startDateStr}
                  onChange={(e) => setStartDateStr(e.target.value)}
                  className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">End date</div>
              <div className="mt-2">
                <input
                  type="date"
                  value={endDateStr}
                  onChange={(e) => setEndDateStr(e.target.value)}
                  className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={onSubmit}>
              Launch Campaign
            </Button>
          </div>
        </div>
      </Card>

      {/* Live preview */}
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Live preview</div>
        <div className="mt-3">
          <CampaignCard campaign={previewCampaign} />
        </div>
      </Card>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

