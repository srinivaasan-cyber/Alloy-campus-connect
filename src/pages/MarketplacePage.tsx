import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomSheet from "../components/BottomSheet";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import type { MarketplaceItem } from "../types";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { Input } from "../components/ui/Input";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import { useMarketplace } from "../hooks/useMarketplace";
import { useSocieties } from "../hooks/useSocieties";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { arrayRemove, arrayUnion } from "firebase/firestore";
import { updateMarketplaceItem } from "../lib/firestore";
import { cn } from "../utils/cn";
import { Heart } from "lucide-react";

type Tab = "rentals" | "marketplace" | "club_store";

function conditionLabel(c: MarketplaceItem["condition"]) {
  switch (c) {
    case "new":
      return "New";
    case "like_new":
      return "Like New";
    case "good":
      return "Good";
    case "fair":
    default:
      return "Fair";
  }
}

function conditionBadgeClass(c: MarketplaceItem["condition"]) {
  switch (c) {
    case "like_new":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "good":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "fair":
      return "bg-gray-100 text-gray-700 border-gray-200";
    case "new":
    default:
      return "bg-blue-100 text-blue-800 border-blue-200";
  }
}

function availabilityBadgeClass(a: MarketplaceItem["availability"]) {
  switch (a) {
    case "available":
      return "bg-green-100 text-green-800 border-green-200";
    case "rented":
      return "bg-red-100 text-red-800 border-red-200";
    case "sold":
      return "bg-rose-100 text-rose-800 border-rose-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
}

function ownerLabel(item: MarketplaceItem, societies: { id: string; name: string }[], userName?: string, uid?: string) {
  if (item.ownerType === "society") {
    const s = societies.find((x) => x.id === item.ownerId);
    return s ? `by ${s.name}` : "by Society";
  }
  return uid && item.ownerId === uid ? `by ${userName ?? "You"}` : "by Student Seller";
}

function iconForRentalCategory(cat: MarketplaceItem["category"]) {
  switch (cat) {
    case "camera":
      return "📷";
    case "audio":
      return "🎙️";
    case "lighting":
      return "💡";
    case "display":
      return "🖥️";
    case "furniture":
      return "🪑";
    case "decoration":
      return "🎈";
    case "costume":
      return "🎭";
    default:
      return "✨";
  }
}

export default function MarketplacePage() {
  const navigate = useNavigate();
  const { toast, showToast, dismiss } = useToast();
  const { items: marketplace, loading } = useMarketplace();
  const { societies } = useSocieties();
  const { user } = useCurrentUser();

  const [tab, setTab] = useState<Tab>("rentals");

  // Rentals
  const [rentalQuery, setRentalQuery] = useState("");
  const [rentalCategory, setRentalCategory] = useState<"all" | "camera" | "audio" | "lighting" | "display" | "other">("all");

  const rentalItems = useMemo(() => marketplace.filter((m) => m.type === "rental"), [marketplace]);

  const filteredRentals = useMemo(() => {
    const q = rentalQuery.trim().toLowerCase();
    return rentalItems.filter((it) => {
      const matchesQuery = !q || it.title.toLowerCase().includes(q) || it.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchesQuery) return false;
      if (rentalCategory === "all") return true;
      if (rentalCategory === "other") return !["camera", "audio", "lighting", "display"].includes(it.category);
      return it.category === rentalCategory;
    });
  }, [rentalItems, rentalQuery, rentalCategory]);

  // Save toggles (rental + marketplace tabs)
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const toggleSaved = async (id: string) => {
    if (!user) return;
    setSaved((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const isSaved = next[id];
      showToast(isSaved ? "success" : "info", isSaved ? "Saved!" : "Removed from saved");
      return next;
    });
    const isSaved = !saved[id];
    await updateMarketplaceItem(id, {
      savedBy: isSaved ? arrayUnion(user.uid) : arrayRemove(user.uid),
    } as never);
  };

  // Rental request bottom sheet
  const [requestItem, setRequestItem] = useState<MarketplaceItem | null>(null);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [requestMsg, setRequestMsg] = useState("");

  const openRentalRequest = (item: MarketplaceItem) => {
    setRequestItem(item);
    setFromDate("");
    setToDate("");
    setRequestMsg("");
  };

  const submitRentalRequest = () => {
    if (!requestItem) return;
    if (!fromDate || !toDate) {
      showToast("error", "Please select both dates.");
      return;
    }
    setRequestItem(null);
    showToast("success", "Rental request sent!");
  };

  // Marketplace (sales)
  const saleItems = useMemo(() => marketplace.filter((m) => m.type === "sale"), [marketplace]);

  // Club store grouping
  const [clubFilterSocietyId, setClubFilterSocietyId] = useState<string | null>(null);

  const clubStoreGroups = useMemo(() => {
    const items = saleItems.filter((m) => m.ownerType === "society");
    const groups = new Map<string, MarketplaceItem[]>();
    for (const it of items) {
      const key = it.ownerId;
      const list = groups.get(key) ?? [];
      list.push(it);
      groups.set(key, list);
    }
    return Array.from(groups.entries()).map(([societyId, list]) => ({ societyId, items: list }));
  }, [saleItems]);

  const clubStoreItems = useMemo(() => {
    if (!clubFilterSocietyId) return [];
    return saleItems.filter((m) => m.ownerType === "society" && m.ownerId === clubFilterSocietyId);
  }, [clubFilterSocietyId, saleItems]);

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-gray-900">Marketplace</div>
            <div className="mt-1 text-sm text-gray-600">Rent equipment, buy merch, and browse club stores (mock).</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {([
            ["rentals", "Rentals"],
            ["marketplace", "Marketplace"],
            ["club_store", "Club Store"],
          ] as const).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={cn(
                "rounded-xl border px-3 py-2 text-xs font-extrabold transition active:scale-[0.98]",
                tab === k ? "border-blue-600 bg-blue-600 text-white" : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </Card>

      {tab === "rentals" ? (
        <>
          {loading ? (
            <Card className="animate-pulse p-4">
              <div className="h-4 w-24 rounded bg-gray-200" />
              <div className="mt-3 h-24 rounded bg-gray-200" />
            </Card>
          ) : null}
          <Card className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-gray-900">Rentals</div>
              <Chip className="bg-amber-50 text-amber-900 border-amber-200">Available & rented</Chip>
            </div>
            <div className="mt-3">
              <Input
                value={rentalQuery}
                onChange={(e) => setRentalQuery(e.target.value)}
                placeholder="Search rentals..."
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {(
                [
                  ["all", "All"],
                  ["camera", "Cameras"],
                  ["audio", "Audio"],
                  ["lighting", "Lighting"],
                  ["display", "Display"],
                  ["other", "Other"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRentalCategory(key)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-semibold transition",
                    rentalCategory === key
                      ? "border-amber-600 bg-amber-600 text-white"
                      : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            {filteredRentals.map((it) => (
              <Card key={it.id} className="p-4">
                <div className="h-20 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/10 via-white to-amber-500/10 ring-1 ring-gray-100">
                  <div className="flex h-full items-end justify-between p-3">
                    <div className="text-2xl">{it.emoji ?? iconForRentalCategory(it.category)}</div>
                    <div className="text-[11px] font-extrabold text-gray-600">📦</div>
                  </div>
                </div>

                <div className="mt-3 flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-extrabold text-gray-900">{it.title}</div>
                    <div className="mt-1 truncate text-[11px] font-semibold text-gray-600">
                      {ownerLabel(it, societies, user?.name, user?.uid)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSaved(it.id)}
                    className={cn(
                      "inline-flex h-9 w-9 items-center justify-center rounded-xl border text-lg transition",
                      saved[it.id]
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50",
                    )}
                    aria-label={saved[it.id] ? "Unsave item" : "Save item"}
                  >
                    <Heart
                      size={18}
                      fill={saved[it.id] ? "currentColor" : "none"}
                      strokeWidth={saved[it.id] ? 2.5 : 2}
                    />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-extrabold", conditionBadgeClass(it.condition))}>
                    {conditionLabel(it.condition)}
                  </span>
                  <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-extrabold", availabilityBadgeClass(it.availability))}>
                    {it.availability === "available" ? "Available" : it.availability === "rented" ? "Rented" : "Sold"}
                  </span>
                </div>

                <div className="mt-3 text-sm font-extrabold text-gray-900">₹{it.price} / day</div>

                <div className="mt-4">
                  <Button className="w-full" onClick={() => openRentalRequest(it)} disabled={it.availability !== "available"}>
                    Request Rental
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="fixed inset-x-0 bottom-20 z-40 mx-auto w-full max-w-[430px] px-4">
            <Button
              className="w-full rounded-2xl bg-amber-600 hover:bg-amber-700"
              onClick={() => navigate("/marketplace/create?type=rental")}
            >
              List Your Equipment
            </Button>
          </div>
        </>
      ) : null}

      {tab === "marketplace" ? (
        <>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-gray-900">Marketplace</div>
              <Chip className="bg-blue-50 text-blue-800 border-blue-200">Buy / Sell</Chip>
            </div>

            <div className="space-y-3">
              {saleItems.map((it) => {
                const society = it.ownerType === "society" ? societies.find((s) => s.id === it.ownerId) : undefined;
                const isStudentSeller = it.ownerType === "user";
                return (
                  <Card key={it.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <PlaceholderMedia
                        emoji={it.emoji ?? "🛍️"}
                        accent={it.accent ?? society?.accent ?? "cyan"}
                        className="h-16 w-16 ring-1"
                        label={it.priceLabel ?? `₹${it.price}`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <div className="truncate text-sm font-extrabold text-gray-900">{it.title}</div>
                          {isStudentSeller ? (
                            <Chip className="bg-amber-50 text-amber-900 border-amber-200">Student Seller</Chip>
                          ) : null}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-gray-600">
                          {ownerLabel(it, societies, user?.name, user?.uid)}
                        </div>

                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-extrabold", conditionBadgeClass(it.condition))}>
                            {conditionLabel(it.condition)}
                          </span>
                          <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-extrabold", availabilityBadgeClass(it.availability))}>
                            {it.availability === "available" ? "Available" : it.availability === "rented" ? "Rented" : "Sold"}
                          </span>
                        </div>

                        <div className="mt-3 text-sm font-extrabold text-gray-900">
                          {it.type === "sale" ? `₹${it.price}` : ""}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <Button
                        variant="secondary"
                        onClick={() => toggleSaved(it.id)}
                      >
                        {saved[it.id] ? "Saved" : "Save"}
                      </Button>
                      <Button onClick={() => showToast("info", "Add to cart UI demo")}>Add (UI)</Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="fixed inset-x-0 bottom-20 z-40 mx-auto w-full max-w-[430px] px-4">
            <Button
              className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700"
              onClick={() => navigate("/marketplace/create?type=sale")}
            >
              Sell Something
            </Button>
          </div>
        </>
      ) : null}

      {tab === "club_store" ? (
        <>
          {clubFilterSocietyId ? (
            <div className="mt-1">
              <Button variant="secondary" onClick={() => setClubFilterSocietyId(null)}>
                ← All clubs
              </Button>
            </div>
          ) : null}

          {clubFilterSocietyId ? (
            <div className="space-y-3">
              {(() => {
                const society = societies.find((s) => s.id === clubFilterSocietyId);
                return (
                  <Card className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 text-2xl">
                          {society?.coverEmoji ?? "🏷️"}
                        </div>
                        <div>
                          <div className="text-sm font-extrabold text-gray-900">{society?.name ?? "Society"}</div>
                          <div className="mt-1 text-xs font-semibold text-gray-600">Club store items</div>
                        </div>
                      </div>
                      <Chip>{clubStoreItems.length} items</Chip>
                    </div>
                  </Card>
                );
              })()}

              <div className="space-y-3">
                {clubStoreItems.map((it) => (
                  <Card key={it.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <PlaceholderMedia
                        emoji={it.emoji ?? "🧩"}
                        accent={it.accent ?? "cyan"}
                        className="h-14 w-14 ring-1"
                        label={it.priceLabel ?? `₹${it.price}`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-extrabold text-gray-900">{it.title}</div>
                        <div className="mt-1 text-xs font-semibold text-gray-600">
                          {ownerLabel(it, societies, user?.name, user?.uid)}
                        </div>
                        <div className="mt-2 text-sm font-extrabold text-gray-900">₹{it.price}</div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {clubStoreGroups.length ? (
                clubStoreGroups.map(({ societyId, items }) => {
                  const society = societies.find((s) => s.id === societyId);
                  return (
                    <div key={societyId} className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 text-2xl">
                            {society?.coverEmoji ?? "🏷️"}
                          </div>
                          <div>
                            <div className="text-sm font-extrabold text-gray-900">{society?.name ?? "Society"}</div>
                            <div className="mt-1 text-xs font-semibold text-gray-600">{society?.category ?? "Store"}</div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setClubFilterSocietyId(societyId)}
                          className="text-xs font-semibold text-gray-600 hover:underline"
                        >
                          View All →
                        </button>
                      </div>

                      <div className="flex gap-3 overflow-x-auto pb-2">
                        {items.map((it) => (
                          <div key={it.id} className="w-64 shrink-0">
                            <Card className="p-4">
                              <PlaceholderMedia
                                emoji={it.emoji ?? "🛍️"}
                                accent={it.accent ?? society?.accent ?? "cyan"}
                                className="h-28 w-full ring-1"
                                label={it.priceLabel ?? `₹${it.price}`}
                              />
                              <div className="mt-3 text-sm font-extrabold text-gray-900 truncate">{it.title}</div>
                              <div className="mt-2 text-xs font-semibold text-gray-600">₹{it.price}</div>
                            </Card>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })
              ) : (
                <Card className="p-4">
                  <div className="text-sm font-semibold text-gray-900">No club store items</div>
                </Card>
              )}
            </div>
          )}
        </>
      ) : null}

      {/* Rental request bottom sheet */}
      <BottomSheet
        isOpen={requestItem !== null}
        onClose={() => setRequestItem(null)}
        title={requestItem ? `Request: ${requestItem.title}` : "Request rental"}
      >
        {requestItem ? (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-900">
              {ownerLabel(requestItem, societies, user?.name, user?.uid)}
            </div>
            <div className="text-sm text-gray-600">{requestItem.description}</div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="text-xs font-semibold text-gray-600">From</div>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="mt-1 h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                />
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-600">To</div>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="mt-1 h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-gray-600">Message to owner</div>
              <textarea
                value={requestMsg}
                onChange={(e) => setRequestMsg(e.target.value)}
                placeholder="Any pickup/return details?"
                className="mt-1 min-h-[110px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <Button className="w-full" onClick={submitRentalRequest}>
              Submit Request
            </Button>
          </div>
        ) : null}
      </BottomSheet>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

