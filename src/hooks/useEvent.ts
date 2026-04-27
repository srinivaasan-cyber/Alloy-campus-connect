import { useEffect, useState } from "react";
import type { Event } from "../types";
import { getEventById } from "../lib/firestore";

export function useEvent(id?: string) {
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setEvent(null);
      setLoading(false);
      return;
    }
    const eventId = id;

    let cancelled = false;

    async function fetchEvent() {
      try {
        setLoading(true);
        setError(null);
        const data = await getEventById(eventId);
        if (!cancelled) {
          setEvent(data);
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

    void fetchEvent();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { event, loading, error };
}

