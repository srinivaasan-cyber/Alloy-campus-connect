import { useMemo, useState } from "react";
import SocietyCard from "../components/cards/SocietyCard";
import { Input } from "../components/ui/Input";
import { Card } from "../components/ui/Card";
import { useSocieties } from "../hooks/useSocieties";

function activityScore(s: { points: number; weeklyJoins: number; growth7dPct: number }) {
  return s.points + s.weeklyJoins * 6 + s.growth7dPct * 12;
}

export default function SocietiesPage() {
  const [query, setQuery] = useState("");
  const { societies, loading, error } = useSocieties();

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
        {loading
          ? Array.from({ length: 3 }).map((_, idx) => (
              <Card key={idx} className="animate-pulse p-4">
                <div className="h-4 w-32 rounded bg-gray-200" />
                <div className="mt-3 h-3 w-56 rounded bg-gray-200" />
                <div className="mt-3 h-20 rounded bg-gray-200" />
              </Card>
            ))
          : null}
        {error && !loading ? (
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900">Failed to load societies</div>
            <div className="mt-1 text-sm text-gray-600">{error}</div>
          </Card>
        ) : null}
        {!loading && !error && !filtered.length ? (
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900">No societies found</div>
            <div className="mt-1 text-sm text-gray-600">Try a different search keyword.</div>
          </Card>
        ) : null}
        {!loading &&
          !error &&
          filtered.map((s, idx) => (
          <SocietyCard key={s.id} society={s} featured={idx === 0 && !query.trim()} />
          ))}
      </div>
    </div>
  );
}

