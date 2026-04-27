import { useNavigate } from "react-router-dom";
import type { MerchItem, Society } from "../../types";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { PlaceholderMedia } from "../ui/PlaceholderMedia";

export default function MerchCard({
  item,
  society,
}: {
  item: MerchItem;
  society: Society;
}) {
  const navigate = useNavigate();
  return (
    <Card className="p-4">
      <PlaceholderMedia
        emoji={item.emoji}
        accent={item.accent}
        className="h-28 w-full"
        label={item.priceLabel}
      />
      <div className="mt-3">
        <div className="truncate text-sm font-semibold text-gray-900">{item.name}</div>
        <button
          onClick={() => navigate(`/society/${society.id}`)}
          className="mt-1 text-xs font-semibold text-gray-600 hover:underline"
        >
          {society.name}
        </button>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button variant="secondary">Save</Button>
          <Button>Add (UI)</Button>
        </div>
      </div>
    </Card>
  );
}

