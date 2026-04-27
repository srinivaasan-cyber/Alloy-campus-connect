import { useEffect, useState } from "react";
import type { MarketplaceItem } from "../types";
import { getAllMarketplaceItems } from "../lib/firestore";

type MarketplaceFilter = {
  type?: "rental" | "sale";
  category?: string;
};

export function useMarketplace(filter?: MarketplaceFilter) {
  const [allItems, setAllItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchItems() {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllMarketplaceItems();
        if (!cancelled) setAllItems(data);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void fetchItems();

    return () => {
      cancelled = true;
    };
  }, []);

  const items = allItems.filter((item) => {
    if (filter?.type && item.type !== filter.type) return false;
    if (filter?.category && item.category !== filter.category) return false;
    return true;
  });

  return { items, loading, error };
}

