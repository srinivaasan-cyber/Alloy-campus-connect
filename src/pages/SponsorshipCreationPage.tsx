import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Chip } from "../components/ui/Chip";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import type { Sponsorship } from "../types";
import { createSponsorship } from "../lib/firestore";
import { Timestamp } from "firebase/firestore";
import { useSocieties } from "../hooks/useSocieties";
import { useEvents } from "../hooks/useEvents";
import { useCurrentUser } from "../hooks/useCurrentUser";

const benefitOptions = [
  "Logo on event banner",
  "Social media shoutout",
  "Stage announcement",
  "Certificate of appreciation",
  "Free event passes",
  "Product placement opportunity",
  "Custom",
] as const;

export default function SponsorshipCreationPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast, showToast, dismiss } = useToast();
  const { societies } = useSocieties();
  const { events } = useEvents();
  const { user } = useCurrentUser();

  const adminSocieties = useMemo(
    () => societies.filter((s) => (user ? s.adminIds.includes(user.uid) : false)),
    [societies, user],
  );
  const isAdmin = adminSocieties.length > 0;
  const optionsSocieties = isAdmin ? adminSocieties : societies;

  const querySocietyId = searchParams.get("societyId") ?? "";
  const [societyId, setSocietyId] = useState<string>(
    querySocietyId && optionsSocieties.some((s) => s.id === querySocietyId) ? querySocietyId : optionsSocieties[0]?.id ?? "",
  );

  const upcomingEvents = useMemo(() => events.filter((e) => e.status === "upcoming"), []);

  const [eventId, setEventId] = useState<string>("");
  const [sponsorName, setSponsorName] = useState("");
  const [sponsorType, setSponsorType] = useState<Sponsorship["sponsorType"]>("brand");
  const [contactEmail, setContactEmail] = useState("");
  const [dealType, setDealType] = useState<Sponsorship["dealType"]>("cash");
  const [dealValue, setDealValue] = useState<string>("");
  const [description, setDescription] = useState("");

  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]);
  const [customBenefit, setCustomBenefit] = useState("");

  const toggleBenefit = (b: string) => {
    setSelectedBenefits((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  };

  const onSubmit = async () => {
    if (!societyId) {
      showToast("error", "Please select a society.");
      return;
    }
    if (sponsorName.trim().length < 2) {
      showToast("error", "Please enter sponsor name.");
      return;
    }
    if (!contactEmail.includes("@")) {
      showToast("error", "Please enter a valid contact email.");
      return;
    }
    if (description.trim().length < 10) {
      showToast("error", "Please describe what you offer.");
      return;
    }
    if (selectedBenefits.length === 0) {
      showToast("error", "Select at least one benefit.");
      return;
    }

    const benefitsResolved = selectedBenefits.includes("Custom")
      ? [...selectedBenefits.filter((b) => b !== "Custom"), customBenefit.trim()].filter(Boolean)
      : selectedBenefits;

    if (!benefitsResolved.length) {
      showToast("error", "Custom benefit text is required.");
      return;
    }

    await createSponsorship({
      societyId,
      sponsorName,
      sponsorType,
      contactEmail,
      dealType,
      dealValue: dealValue ? Number(dealValue) : undefined,
      description,
      benefits: benefitsResolved,
      status: "proposed",
      eventId: eventId || undefined,
      proposedAt: Timestamp.now(),
    });
    showToast("success", "Proposal submitted!");

    // For better UX, take user back to the relevant society.
    navigate(`/society/${societyId}`, { replace: true });
  };

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Post Sponsorship Request</div>
        <div className="mt-1 text-sm text-gray-600">Submit a sponsor proposal for your society.</div>
      </Card>

      <Card className="p-4">
        <div className="space-y-4">
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Society</div>
            <div className="mt-2">
              <select
                value={societyId}
                onChange={(e) => setSocietyId(e.target.value)}
                className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              >
                {optionsSocieties.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Event link (optional)</div>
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
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Sponsor name</div>
            <div className="mt-2">
              <Input value={sponsorName} onChange={(e) => setSponsorName(e.target.value)} placeholder="e.g. NexaTech Innovations" />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Sponsor type</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(
                [
                  ["brand", "Brand"],
                  ["local_business", "Local Business"],
                  ["alumni", "Alumni"],
                  ["corporate", "Corporate"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSponsorType(k)}
                  className={
                    sponsorType === k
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
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Contact email</div>
            <div className="mt-2">
              <Input
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="name@company.com"
                inputMode="email"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Deal type</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(
                [
                  ["cash", "Cash"],
                  ["in_kind", "In-Kind"],
                  ["both", "Both"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setDealType(k)}
                  className={
                    dealType === k
                      ? "rounded-xl border border-teal-600 bg-teal-600 px-3 py-2 text-xs font-extrabold text-white"
                      : "rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-extrabold text-gray-900 hover:bg-gray-50"
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-3">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Estimated value (optional) — INR</div>
              <div className="mt-2">
                <Input value={dealValue} onChange={(e) => setDealValue(e.target.value)} inputMode="numeric" placeholder="e.g. 25000" />
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">What are you offering the sponsor?</div>
            <div className="mt-2">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Logo placements, stage mentions, social shoutouts, passes..."
                className="min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Benefits checklist</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {benefitOptions.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => toggleBenefit(b)}
                  className={
                    selectedBenefits.includes(b)
                      ? "rounded-full border border-amber-600 bg-amber-600 px-3 py-1 text-xs font-extrabold text-white"
                      : "rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-extrabold text-gray-900 hover:bg-gray-50"
                  }
                >
                  {b === "Custom" ? "Custom" : b}
                </button>
              ))}
            </div>

            {selectedBenefits.includes("Custom") ? (
              <div className="mt-3">
                <div className="text-xs font-semibold text-gray-500">Custom benefit</div>
                <div className="mt-2">
                  <Input value={customBenefit} onChange={(e) => setCustomBenefit(e.target.value)} placeholder="e.g. Branded booth on entry gate" />
                </div>
              </div>
            ) : null}
          </div>

          <div>
            <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={onSubmit}>
              Submit Proposal
            </Button>
          </div>
        </div>
      </Card>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

