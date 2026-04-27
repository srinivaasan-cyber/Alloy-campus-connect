import type { Sponsorship } from "../types";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";
import { cn } from "../utils/cn";

function sponsorTypeLabel(t: Sponsorship["sponsorType"]) {
  switch (t) {
    case "brand":
      return "Brand";
    case "local_business":
      return "Local Business";
    case "alumni":
      return "Alumni";
    case "corporate":
      return "Corporate";
    default:
      return "Sponsor";
  }
}

function dealTypeLabel(t: Sponsorship["dealType"]) {
  switch (t) {
    case "cash":
      return "Cash";
    case "in_kind":
      return "In-Kind";
    case "both":
      return "Both";
    default:
      return "Deal";
  }
}

function statusBadge(status: Sponsorship["status"]) {
  switch (status) {
    case "proposed":
      return "bg-amber-100 text-amber-800 border border-amber-200";
    case "negotiating":
      return "bg-teal-100 text-teal-800 border border-teal-200";
    case "confirmed":
      return "bg-green-100 text-green-800 border border-green-200";
    case "completed":
      return "bg-gray-100 text-gray-700 border border-gray-200";
    case "rejected":
      return "bg-red-100 text-red-800 border border-red-200";
    default:
      return "bg-gray-100 text-gray-700 border border-gray-200";
  }
}

export default function SponsorshipCard({ sponsorship }: { sponsorship: Sponsorship }) {
  const statusText =
    sponsorship.status === "proposed"
      ? "Proposed"
      : sponsorship.status === "negotiating"
        ? "Negotiating"
        : sponsorship.status === "confirmed"
          ? "Confirmed"
          : sponsorship.status === "completed"
            ? "Completed"
            : sponsorship.status === "rejected"
              ? "Rejected"
              : sponsorship.status;

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-extrabold text-gray-900">{sponsorship.sponsorName}</div>
          <div className="mt-1 text-xs font-semibold text-gray-600">{sponsorTypeLabel(sponsorship.sponsorType)}</div>
        </div>
        <div className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", statusBadge(sponsorship.status))}>
          {statusText}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Chip className="bg-blue-50 text-blue-800 border-blue-200">
          {dealTypeLabel(sponsorship.dealType)}
          {typeof sponsorship.dealValue === "number" ? ` • ₹${sponsorship.dealValue.toLocaleString()}` : ""}
        </Chip>
        {sponsorship.eventId ? <Chip className="bg-gray-50 text-gray-700 border-gray-200">Event-specific</Chip> : null}
      </div>

      <div className="mt-3 text-sm text-gray-600">{sponsorship.description}</div>

      <div className="mt-3 flex flex-wrap gap-2">
        {sponsorship.benefits.map((b) => (
          <Chip key={b} className="bg-white border-gray-200 text-gray-700">
            {b}
          </Chip>
        ))}
      </div>
    </Card>
  );
}

