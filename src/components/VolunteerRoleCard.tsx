import type { VolunteerRole } from "../types";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";
import { ProgressBar } from "./ui/ProgressBar";
import { Button } from "./ui/Button";
import { cn } from "../utils/cn";

export default function VolunteerRoleCard({
  role,
  onApply,
}: {
  role: VolunteerRole;
  onApply: () => void;
}) {
  const left = Math.max(0, role.spotsTotal - role.spotsFilled);

  const statusBadge =
    role.status === "open"
      ? "bg-teal-100 text-teal-800 border border-teal-200"
      : role.status === "filled"
        ? "bg-gray-100 text-gray-700 border border-gray-200"
        : "bg-red-100 text-red-800 border border-red-200";

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-extrabold text-gray-900">{role.title}</div>
          <div className="mt-1 text-sm text-gray-600">{role.description}</div>
        </div>
        <div className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", statusBadge)}>
          {role.status === "open" ? "Open" : role.status === "filled" ? "Filled" : "Closed"}
        </div>
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
          <span>{role.spotsFilled} of {role.spotsTotal} spots filled</span>
          {role.status === "open" ? <span>{left} spots left</span> : <span /> }
        </div>
        <div className="mt-2">
          <ProgressBar value={role.spotsFilled} max={role.spotsTotal} tone="status" />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {role.skillsRequired.length ? (
          role.skillsRequired.map((s) => (
            <Chip key={s} className="bg-blue-50 text-blue-800 border-blue-200">
              {s}
            </Chip>
          ))
        ) : (
          <Chip className="bg-gray-50 text-gray-700 border-gray-200">No skills required</Chip>
        )}
      </div>

      <div className="mt-4">
        {role.status === "open" ? (
          <Button className="w-full" onClick={onApply}>
            Apply as Volunteer
          </Button>
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-center text-xs font-semibold text-gray-600">
            {role.status === "filled" ? "Filled" : "Closed"}
          </div>
        )}
      </div>
    </Card>
  );
}

