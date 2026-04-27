import { useEffect, useState } from "react";
import type { Sponsorship } from "../types";
import { getAllSponsorships } from "../lib/firestore";

export function useSponsorships(societyId?: string) {
  const [allSponsorships, setAllSponsorships] = useState<Sponsorship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchSponsorships() {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllSponsorships();
        if (!cancelled) setAllSponsorships(data);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void fetchSponsorships();

    return () => {
      cancelled = true;
    };
  }, []);

  const sponsorships = societyId
    ? allSponsorships.filter((s) => s.societyId === societyId)
    : allSponsorships;

  return { sponsorships, loading, error };
}

