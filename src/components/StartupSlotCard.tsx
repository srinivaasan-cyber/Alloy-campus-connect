import type { StartupSlot } from "../types";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";
import { Button } from "./ui/Button";
import { ProgressBar } from "./ui/ProgressBar";
import { cn } from "../utils/cn";

function iconFor(type: StartupSlot["type"]) {
  switch (type) {
    case "food":
      return "🍔";
    case "games":
      return "🎮";
    case "merchandise":
      return "🧢";
    case "tech_setup":
      return "🧰";
    case "photography":
      return "📸";
    case "refreshments":
      return "🥤";
    default:
      return "✨";
  }
}

function earningsFor(slot: StartupSlot) {
  if (typeof slot.fee === "number" && slot.fee > 0) return `Keep ₹${slot.fee}`;
  if (typeof slot.revenueShare === "number") return `Keep ${slot.revenueShare}% of revenue`;
  return "Keep earnings";
}

export default function StartupSlotCard({
  slot,
  onPitch,
}: {
  slot: StartupSlot;
  onPitch: () => void;
}) {
  const left = Math.max(0, slot.spotsTotal - slot.spotsFilled);
  const statusBadge =
    slot.status === "open"
      ? "bg-amber-100 text-amber-800 border border-amber-200"
      : slot.status === "filled"
        ? "bg-gray-100 text-gray-700 border border-gray-200"
        : "bg-red-100 text-red-800 border border-red-200";

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div className="text-xl">{iconFor(slot.type)}</div>
            <div className="text-sm font-extrabold text-gray-900">{slot.title}</div>
          </div>
          <div className="mt-1 text-sm text-gray-600">{slot.description}</div>
        </div>
        <div className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", statusBadge)}>
          {slot.status === "open" ? "Open" : slot.status === "filled" ? "Filled" : "Closed"}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Chip className="bg-amber-50 text-amber-900 border-amber-200">{earningsFor(slot)}</Chip>
        <Chip className="bg-blue-50 text-blue-800 border-blue-200">{slot.spotsFilled}/{slot.spotsTotal} filled</Chip>
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
          <span>{left} spots available</span>
          <span />
        </div>
        <div className="mt-2">
          <ProgressBar value={slot.spotsFilled} max={slot.spotsTotal} tone="explore" />
        </div>
      </div>

      <div className="mt-4">
        {slot.status === "open" ? (
          <Button className="w-full" onClick={onPitch}>
            Pitch Your Startup
          </Button>
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-center text-xs font-semibold text-gray-600">
            {slot.status === "filled" ? "Filled" : "Closed"}
          </div>
        )}
      </div>
    </Card>
  );
}

