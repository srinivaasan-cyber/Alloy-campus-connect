import MerchCard from "../components/cards/MerchCard";
import { Card } from "../components/ui/Card";
import { merch, societies } from "../data";

export default function MarketplacePage() {
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="text-sm font-semibold text-zinc-50">Marketplace</div>
        <div className="mt-1 text-sm text-zinc-300">
          Merch drops from societies — UI-only demo cards.
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3">
        {merch.map((m) => {
          const society = societies.find((s) => s.id === m.societyId)!;
          return <MerchCard key={m.id} item={m} society={society} />;
        })}
      </div>
    </div>
  );
}

