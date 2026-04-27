import { useState } from "react";
import type { Badge } from "../types";
import { Card } from "./ui/Card";
import BottomSheet from "./BottomSheet";

export default function BadgeCard({ badge }: { badge: Badge }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card onClick={() => setOpen(true)} className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-50 text-lg">
            {badge.iconName}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-extrabold text-gray-900">{badge.name}</div>
            <div className="mt-1 line-clamp-2 text-xs font-semibold text-gray-600">{badge.description}</div>
          </div>
        </div>
      </Card>

      <BottomSheet
        isOpen={open}
        onClose={() => setOpen(false)}
        title={badge.name}
      >
        <div className="text-sm text-gray-600">{badge.description}</div>
        <div className="mt-3 text-xs font-semibold text-gray-500">
          Earned: {badge.earnedAt.toDate().toLocaleDateString()}
        </div>
      </BottomSheet>
    </>
  );
}

