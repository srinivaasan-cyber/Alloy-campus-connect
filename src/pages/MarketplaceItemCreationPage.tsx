import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import TagInput from "../components/TagInput";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { createMarketplaceItem } from "../lib/firestore";
import { Timestamp } from "firebase/firestore";
import { useCurrentUser } from "../hooks/useCurrentUser";

type ItemType = "rental" | "sale";

const rentalCategories = ["Camera", "Audio", "Lighting", "Display", "Furniture", "Decoration", "Costume", "Other"] as const;

export default function MarketplaceItemCreationPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast, showToast, dismiss } = useToast();
  const { user } = useCurrentUser();

  const initialType = (searchParams.get("type") as ItemType | null) ?? "rental";

  const [itemType, setItemType] = useState<ItemType>(initialType);
  const [category, setCategory] = useState<string>("camera");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<string>("");
  const [condition, setCondition] = useState<"new" | "like_new" | "good" | "fair">("like_new");
  const [tags, setTags] = useState<string[]>([]);

  const [imageLabel, setImageLabel] = useState<string>("No image selected");

  const onSubmit = async () => {
    if (title.trim().length < 3) {
      showToast("error", "Please enter a title.");
      return;
    }
    if (description.trim().length < 10) {
      showToast("error", "Please add a bit more description.");
      return;
    }
    const n = Number(price);
    if (!Number.isFinite(n) || n <= 0) {
      showToast("error", "Please enter a valid price.");
      return;
    }
    if (!tags.length) {
      showToast("error", "Add at least one tag.");
      return;
    }

    if (!user) {
      showToast("error", "Please sign in first.");
      return;
    }
    await createMarketplaceItem({
      type: itemType,
      category: category as
        | "camera"
        | "audio"
        | "lighting"
        | "display"
        | "furniture"
        | "decoration"
        | "costume"
        | "other",
      title,
      description,
      imageUrl: "",
      price: Number(price),
      currency: "INR",
      ownerId: user.uid,
      ownerType: "user",
      college: user.college,
      availability: "available",
      condition,
      tags,
      savedBy: [],
      createdAt: Timestamp.now(),
      name: title,
      priceLabel: `₹${Number(price)}`,
      emoji: "📦",
      societyId: "",
      accent: "cyan",
    });
    showToast("success", "Item listed!");
    navigate("/marketplace", { replace: true });
  };

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">List an Item</div>
        <div className="mt-1 text-sm text-gray-600">UI-only listing form (no backend writes).</div>
      </Card>

      <Card className="p-4">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Type</div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {([
            ["rental", "Rental"],
            ["sale", "Sale"],
          ] as const).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setItemType(k)}
              className={
                itemType === k
                  ? "rounded-xl border border-blue-600 bg-blue-600 px-3 py-2 text-xs font-extrabold text-white"
                  : "rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-extrabold text-gray-900 hover:bg-gray-50"
              }
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</div>
          <div className="mt-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
            >
              {rentalCategories.map((label) => {
                const key =
                  label === "Camera"
                    ? "camera"
                    : label === "Audio"
                      ? "audio"
                      : label === "Lighting"
                        ? "lighting"
                        : label === "Display"
                          ? "display"
                          : label === "Furniture"
                            ? "furniture"
                            : label === "Decoration"
                              ? "decoration"
                              : label === "Costume"
                                ? "costume"
                                : "other";
                return (
                  <option key={label} value={key}>
                    {label}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</div>
          <div className="mt-2">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Sony ZV-E10 Camera" />
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Description</div>
          <div className="mt-2">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe condition, what comes with it, pickup rules..."
              className="min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Price</div>
          <div className="mt-2 flex items-end gap-3">
            <div className="flex-1">
              <Input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                inputMode="numeric"
                placeholder="Enter price"
              />
            </div>
            <div className="pb-1 text-xs font-semibold text-gray-600">{itemType === "rental" ? "/ day" : "fixed"}</div>
          </div>
        </div>

        {itemType === "rental" ? (
          <div className="mt-4">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Condition</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(
                [
                  ["new", "New"],
                  ["like_new", "Like New"],
                  ["good", "Good"],
                  ["fair", "Fair"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setCondition(k)}
                  className={
                    condition === k
                      ? "rounded-xl border border-amber-600 bg-amber-600 px-3 py-2 text-xs font-extrabold text-white"
                      : "rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-extrabold text-gray-900 hover:bg-gray-50"
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Image upload</div>
          <div className="mt-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="text-sm font-semibold text-gray-900">Upload (UI-only)</div>
              <div className="mt-1 text-xs text-gray-600">{imageLabel}</div>
              <div className="mt-3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    setImageLabel(f ? f.name : "No image selected");
                  }}
                  className="w-full text-sm text-gray-700"
                />
              </div>
              <div className="mt-3 h-16 rounded-2xl bg-gradient-to-br from-blue-600/10 via-white to-amber-500/10" />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Tags</div>
          <div className="mt-2">
            <TagInput tags={tags} onChange={setTags} placeholder="Add a tag..." maxTags={12} />
          </div>
        </div>

        <div className="mt-4">
          <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={onSubmit}>
            List Item
          </Button>
        </div>
      </Card>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

