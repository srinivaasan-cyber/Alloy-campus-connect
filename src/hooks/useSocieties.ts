import { useEffect, useState } from "react";
import type { Society } from "../types";
import { onSocietiesSnapshot } from "../lib/firestore";

export function useSocieties() {
  const [societies, setSocieties] = useState<Society[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const unsub = onSocietiesSnapshot(
      (next) => {
        setSocieties(next);
        setLoading(false);
      },
      (err) => {
        setError(err.message || "Failed to load societies.");
        setLoading(false);
      }
    );
    return unsub;
  }, []);

  return { societies, loading, error };
}

