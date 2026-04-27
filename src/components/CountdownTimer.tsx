import { useEffect, useMemo, useState } from "react";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function diffToParts(targetMs: number) {
  const now = Date.now();
  const diffMs = Math.max(0, targetMs - now);

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export default function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const targetMs = useMemo(() => targetDate.getTime(), [targetDate]);
  const [parts, setParts] = useState(() => diffToParts(targetMs));

  useEffect(() => {
    const t = window.setInterval(() => {
      setParts(diffToParts(targetMs));
    }, 1000);
    return () => window.clearInterval(t);
  }, [targetMs]);

  const d = clamp(parts.days, 0, 9999);
  const h = clamp(parts.hours, 0, 23);
  const m = clamp(parts.minutes, 0, 59);
  const s = clamp(parts.seconds, 0, 59);

  return (
    <div className="flex items-baseline gap-3">
      <div className="text-2xl font-extrabold text-gray-900">{d}</div>
      <div className="text-xs font-semibold text-gray-500">days</div>
      <div className="text-sm font-extrabold text-gray-900">
        {String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
      </div>
    </div>
  );
}

