import { useEffect, useState } from "react";
import type { Collaboration } from "../types";
import { onCollaborationsSnapshot } from "../lib/firestore";

export function useCollaborations() {
  const [collaborations, setCollaborations] = useState<Collaboration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const unsub = onCollaborationsSnapshot(
      (next) => {
        setCollaborations(next);
        setLoading(false);
      },
      (err) => {
        setError(err.message || "Failed to load collaborations.");
        setLoading(false);
      }
    );
    return unsub;
  }, []);

  return { collaborations, loading, error };
}

