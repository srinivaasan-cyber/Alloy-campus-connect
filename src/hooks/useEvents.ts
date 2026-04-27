import { useEffect, useState } from "react";
import type { Event } from "../types";
import { getAllEvents } from "../lib/firestore";

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchEvents() {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllEvents();
        if (!cancelled) {
          setEvents(data);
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

    void fetchEvents();

    return () => {
      cancelled = true;
    };
  }, []);

  return { events, loading, error };
}

