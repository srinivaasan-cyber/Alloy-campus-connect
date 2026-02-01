import { useMemo, useState } from "react";
import SocietyCard from "../components/cards/SocietyCard";
import { Input } from "../components/ui/Input";
import { societies } from "../data";

export default function SocietiesPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return societies;
    return societies.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search societies, categories..."
      />

      <div className="grid grid-cols-1 gap-3">
        {filtered.map((s) => (
          <SocietyCard key={s.id} society={s} />
        ))}
      </div>
    </div>
  );
}

