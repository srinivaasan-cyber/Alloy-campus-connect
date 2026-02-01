import { useMemo, useState } from "react";
import SocietyCard from "../components/cards/SocietyCard";
import { Input } from "../components/ui/Input";
import { societies } from "../data";

function activityScore(s: (typeof societies)[number]) {
  return s.points + s.weeklyJoins * 6 + s.growth7dPct * 12;
}

export default function SocietiesPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ordered = [...societies].sort((a, b) => activityScore(b) - activityScore(a));
    if (!q) return ordered;
    return ordered.filter((s) => {
      const matches =
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.labels.some((l) => l.toLowerCase().includes(q));
      return matches;
    });
  }, [query]);

  return (
    <div className="space-y-4">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search societies, labels, categories..."
      />

      <div className="grid grid-cols-1 gap-3">
        {filtered.map((s) => (
          <SocietyCard key={s.id} society={s} />
        ))}
      </div>
    </div>
  );
}

