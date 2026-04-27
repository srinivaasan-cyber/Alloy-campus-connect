import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { events, societies, sponsorships } from "../data";
import SponsorshipCard from "../components/SponsorshipCard";

export default function SponsorshipDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast, dismiss } = useToast();

  const sponsorship = useMemo(
    () => sponsorships.find((s) => s.id === id),
    [id],
  );

  const society = sponsorship ? societies.find((s) => s.id === sponsorship.societyId) : undefined;
  const event = useMemo(
    () => (sponsorship?.eventId ? events.find((e) => e.id === sponsorship.eventId) : undefined),
    [sponsorship],
  );

  if (!sponsorship) {
    return (
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Sponsorship not found</div>
        <div className="mt-3">
          <Button onClick={() => navigate("/societies")}>Back</Button>
        </div>
        <Toast toast={toast} onClose={dismiss} />
      </Card>
    );
  }

  const statusChipClass =
    sponsorship.status === "confirmed"
      ? "bg-green-100 text-green-800 border-green-200"
      : sponsorship.status === "negotiating"
        ? "bg-teal-100 text-teal-800 border-teal-200"
        : sponsorship.status === "proposed"
          ? "bg-amber-100 text-amber-800 border-amber-200"
          : sponsorship.status === "completed"
            ? "bg-gray-100 text-gray-700 border-gray-200"
            : "bg-red-100 text-red-800 border-red-200";

  const statusText =
    sponsorship.status === "proposed"
      ? "Proposed"
      : sponsorship.status === "negotiating"
        ? "Negotiating"
        : sponsorship.status === "confirmed"
          ? "Confirmed"
          : sponsorship.status === "completed"
            ? "Completed"
            : sponsorship.status;

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Sponsorship</div>
            <div className="mt-2 text-lg font-extrabold text-gray-900">{sponsorship.sponsorName}</div>
            <div className="mt-1 text-sm font-semibold text-gray-600">
              {society?.name ?? "Society"} {sponsorship.eventId ? "• linked event" : ""}
            </div>
          </div>
          <Link to={`/society/${sponsorship.societyId}`}>
            <Button variant="secondary">Back to Society</Button>
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Chip className={`rounded-full border px-2.5 py-1 text-xs font-extrabold ${statusChipClass}`}>
            {statusText}
          </Chip>
          <Chip className="bg-blue-50 text-blue-800 border-blue-200">
            {sponsorship.dealType.replace("_", " ")}
            {typeof sponsorship.dealValue === "number" ? ` • ₹${sponsorship.dealValue.toLocaleString()}` : ""}
          </Chip>
          <Chip className="bg-white border-gray-200 text-gray-700">
            {sponsorship.sponsorType.replace("_", " ")}
          </Chip>
        </div>
      </Card>

      {society ? <SponsorshipCard sponsorship={sponsorship} /> : null}

      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Benefits</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {sponsorship.benefits.map((b) => (
            <Chip key={b} className="bg-white border-gray-200 text-gray-700">
              {b}
            </Chip>
          ))}
        </div>
      </Card>

      {event ? (
        <Card className="p-4">
          <div className="text-sm font-semibold text-gray-900">Linked event</div>
          <div className="mt-2 text-sm text-gray-600">{event.title}</div>
          <div className="mt-3">
            <Link to={`/event/${event.id}`}>
              <Button className="w-full" variant="secondary">
                View Event
              </Button>
            </Link>
          </div>
        </Card>
      ) : null}

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

