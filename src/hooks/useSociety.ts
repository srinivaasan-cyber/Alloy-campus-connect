import { useEffect, useState } from "react";
import type { Society } from "../types";
import { getSocietyById } from "../lib/firestore";

export function useSociety(id?: string) {
  const [society, setSociety] = useState<Society | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setSociety(null);
      setLoading(false);
      return;
    }
    const societyId = id;

    let cancelled = false;

    async function fetchSociety() {
      try {
        setLoading(true);
        setError(null);
        const data = await getSocietyById(societyId);
        if (!cancelled) {
          setSociety(data);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setError((err as Error).message);
          setLoading(false);
        }
      }
    }

    void fetchSociety();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { society, loading, error };
}

