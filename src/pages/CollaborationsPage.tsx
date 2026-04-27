import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { Input } from "../components/ui/Input";
import BottomSheet from "../components/BottomSheet";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { useEffect } from "react";
import type { Collaboration, Event, StartupSlot, VolunteerRole, Sponsorship } from "../types";
import { cn } from "../utils/cn";
import CampaignCard from "../components/CampaignCard";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useSocieties } from "../hooks/useSocieties";
import { useEvents } from "../hooks/useEvents";
import { useCollaborations } from "../hooks/useCollaborations";
import { useSponsorships } from "../hooks/useSponsorships";
import { getAllCampaigns } from "../lib/firestore";
import type { MarketingCampaign } from "../types";
import { Timestamp, addDoc, collection, doc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../components/firebase";

type TabKey = "find" | "opportunities" | "sponsorships" | "marketing";

function collabTypeLabel(t: Collaboration["type"]) {
  switch (t) {
    case "team_recruitment":
      return "Team";
    case "event_volunteer":
      return "Volunteers";
    case "startup_participation":
      return "Startup Slots";
    case "project":
      return "Projects";
    default:
      return "Collab";
  }
}

function collabTypeBadgeClass(t: Collaboration["type"]) {
  switch (t) {
    case "team_recruitment":
      return "bg-purple-100 text-purple-800 border-purple-200";
    case "event_volunteer":
      return "bg-teal-100 text-teal-800 border-teal-200";
    case "startup_participation":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "project":
      return "bg-blue-100 text-blue-800 border-blue-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
}

function formatDeadline(ts: Collaboration["deadline"] | null | undefined) {
  if (!ts) return null;
  return ts.toDate().toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function isSocietyAdmin(uid: string, society: { adminIds: string[] }) {
  return society.adminIds.includes(uid);
}

export default function CollaborationsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get("tab") as TabKey | null) ?? "find";

  const [tab, setTab] = useState<TabKey>(initialTab);

  const { toast, showToast, dismiss } = useToast();
  const { user } = useCurrentUser();
  const { societies } = useSocieties();
  const { events } = useEvents();
  const { collaborations, loading } = useCollaborations();
  const { sponsorships } = useSponsorships();
  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>([]);

  // Tab 1: Find Collabs
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "team" | "volunteers" | "startup" | "projects">("all");

  // Collab apply bottom sheet
  const [applyCollab, setApplyCollab] = useState<Collaboration | null>(null);
  const [applyWhy, setApplyWhy] = useState("");
  const [applyWhyError, setApplyWhyError] = useState<string | null>(null);

  // Tab 2: Volunteer roles apply
  const [applyVolunteer, setApplyVolunteer] = useState<{
    event: Event;
    role: VolunteerRole;
  } | null>(null);
  const [volunteerExp, setVolunteerExp] = useState("");
  const [volunteerExpError, setVolunteerExpError] = useState<string | null>(null);

  // Tab 2: Startup slot pitch
  const [pitchSlot, setPitchSlot] = useState<{
    event: Event;
    slot: StartupSlot;
  } | null>(null);
  const [startupName, setStartupName] = useState("");
  const [startupPitch, setStartupPitch] = useState("");
  const [startupPitchError, setStartupPitchError] = useState<string | null>(null);

  // Tab 3: Sponsorships toggle + manage deals state
  const [sponsorshipView, setSponsorshipView] = useState<"find" | "manage">("find");
  const [selectedSponsorCategory, setSelectedSponsorCategory] = useState<
    "all" | "brand" | "local_business" | "alumni" | "corporate"
  >("all");
  const [dealStatusOverrides, setDealStatusOverrides] = useState<Record<string, Sponsorship["status"]>>({});
  const [expandedDealId, setExpandedDealId] = useState<string | null>(null);

  // Tab 4: Marketing toggle + filter
  const [marketingView, setMarketingView] = useState<"discover" | "my">("discover");
  const [marketingFilter, setMarketingFilter] = useState<"all" | "events" | "countdowns" | "polls">("all");

  const adminSocietyIds = useMemo(
    () => societies.filter((s) => (user ? isSocietyAdmin(user.uid, s) : false)).map((s) => s.id),
    [societies, user]
  );

  useEffect(() => {
    const run = async () => {
      try {
        const rows = await getAllCampaigns();
        setCampaigns(rows);
      } catch {
        setCampaigns([]);
      }
    };
    void run();
  }, []);

  const filteredCollabs = useMemo(() => {
    const q = query.trim().toLowerCase();

    return collaborations
      .filter((c) => {
        if (typeFilter === "all") return true;
        if (typeFilter === "team") return c.type === "team_recruitment";
        if (typeFilter === "volunteers") return c.type === "event_volunteer";
        if (typeFilter === "startup") return c.type === "startup_participation";
        if (typeFilter === "projects") return c.type === "project";
        return true;
      })
      .filter((c) => {
        if (!q) return true;
        return (
          c.title.toLowerCase().includes(q) ||
          c.skillTags.some((s) => s.toLowerCase().includes(q)) ||
          collabTypeLabel(c.type).toLowerCase().includes(q)
        );
      });
  }, [query, typeFilter]);

  const upcomingEvents = useMemo(() => events.filter((e) => e.status === "upcoming"), []);

  const volunteerRolesFromEvents = useMemo(() => upcomingEvents.flatMap((e) => e.volunteerRoles.map((r) => ({ event: e, role: r }))), [
    upcomingEvents,
  ]);

  const startupSlotsFromEvents = useMemo(
    () => upcomingEvents.flatMap((e) => e.startupSlots.map((s) => ({ event: e, slot: s }))),
    [upcomingEvents],
  );

  const activeCampaigns = useMemo(() => campaigns.filter((c) => c.status === "active"), []);

  const visibleCampaigns = useMemo(() => {
    if (marketingFilter === "all") return activeCampaigns;
    if (marketingFilter === "events") return activeCampaigns.filter((c) => c.type === "featured_event");
    if (marketingFilter === "countdowns") return activeCampaigns.filter((c) => c.type === "countdown");
    if (marketingFilter === "polls") return activeCampaigns.filter((c) => c.type === "poll");
    return activeCampaigns;
  }, [activeCampaigns, marketingFilter]);

  const visibleSponsorships = useMemo(() => {
    return sponsorships.filter((sp) => adminSocietyIds.includes(sp.societyId));
  }, [adminSocietyIds]);

  const sponsorDiscovery = useMemo(() => {
    const list = sponsorships.filter((sp) => {
      if (selectedSponsorCategory === "all") return true;
      return sp.sponsorType === selectedSponsorCategory;
    });
    const uniqueByName = new Map<string, Sponsorship>();
    for (const sp of list) {
      if (!uniqueByName.has(sp.sponsorName)) uniqueByName.set(sp.sponsorName, sp);
    }
    return Array.from(uniqueByName.values());
  }, [selectedSponsorCategory]);

  const selectedCollabSociety = useMemo(() => {
    if (!applyCollab?.societyId) return undefined;
    return societies.find((s) => s.id === applyCollab.societyId);
  }, [applyCollab]);

  const closeAllSheets = () => {
    setApplyCollab(null);
    setApplyWhy("");
    setApplyWhyError(null);

    setApplyVolunteer(null);
    setVolunteerExp("");
    setVolunteerExpError(null);

    setPitchSlot(null);
    setStartupName("");
    setStartupPitch("");
    setStartupPitchError(null);
  };

  return (
    <div className="space-y-4 pb-8">
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ["find", "Find"],
            ["opportunities", "Opportunities"],
            ["sponsorships", "Deals"],
            ["marketing", "Marketing"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={cn(
              "rounded-xl border px-3 py-2 text-xs font-extrabold transition active:scale-[0.98]",
              tab === k
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "find" ? (
        <Card className="p-4">
          <div className="text-sm font-semibold text-gray-900">Find Collabs</div>
          <div className="mt-1 text-sm text-gray-600">Search team-ups, event volunteers, startup slots, and projects.</div>

          <div className="mt-3">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, skills, or type..."
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                ["all", "All"],
                ["team", "Team"],
                ["volunteers", "Volunteers"],
                ["startup", "Startup Slots"],
                ["projects", "Projects"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTypeFilter(key)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold transition",
                  typeFilter === key
                    ? "border-teal-600 bg-teal-600 text-white"
                    : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </Card>
      ) : null}

      {tab === "opportunities" ? (
        <Card className="p-4">
          <div className="text-sm font-semibold text-gray-900">Event Opportunities</div>
          <div className="mt-1 text-sm text-gray-600">Volunteer roles and startup slots from upcoming events.</div>

          {user?.isStartup ? (
            <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-3">
              <div className="text-xs font-extrabold uppercase tracking-wide text-amber-700">Verified Startup</div>
              <div className="mt-1 text-sm font-semibold text-amber-900">
                You&apos;re registered as a startup. Your applications get a verified badge.
              </div>
            </div>
          ) : null}
        </Card>
      ) : null}

      {tab === "sponsorships" ? (
        <Card className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-gray-900">Sponsorships</div>
              <div className="mt-1 text-sm text-gray-600">Find sponsors or manage deals (mock).</div>
            </div>
            <div className="flex overflow-hidden rounded-xl border border-gray-200 bg-white">
              <button
                type="button"
                onClick={() => setSponsorshipView("find")}
                className={cn(
                  "px-3 py-2 text-xs font-semibold transition",
                  sponsorshipView === "find" ? "bg-blue-600 text-white" : "text-gray-900 hover:bg-gray-50",
                )}
              >
                Find Sponsors
              </button>
              <button
                type="button"
                onClick={() => setSponsorshipView("manage")}
                disabled={!adminSocietyIds.length}
                className={cn(
                  "px-3 py-2 text-xs font-semibold transition",
                  !adminSocietyIds.length ? "cursor-not-allowed opacity-60" : "",
                  sponsorshipView === "manage" ? "bg-blue-600 text-white" : "text-gray-900 hover:bg-gray-50",
                )}
              >
                Manage Deals
              </button>
            </div>
          </div>
        </Card>
      ) : null}

      {tab === "marketing" ? (
        <Card className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-gray-900">Marketing</div>
              <div className="mt-1 text-sm text-gray-600">Discover campaigns or manage your society&apos;s reach.</div>
            </div>
            <div className="flex overflow-hidden rounded-xl border border-gray-200 bg-white">
              <button
                type="button"
                onClick={() => setMarketingView("discover")}
                className={cn(
                  "px-3 py-2 text-xs font-semibold transition",
                  marketingView === "discover" ? "bg-blue-600 text-white" : "text-gray-900 hover:bg-gray-50",
                )}
              >
                Discover
              </button>
              <button
                type="button"
                onClick={() => setMarketingView("my")}
                disabled={!adminSocietyIds.length}
                className={cn(
                  "px-3 py-2 text-xs font-semibold transition",
                  !adminSocietyIds.length ? "cursor-not-allowed opacity-60" : "",
                  marketingView === "my" ? "bg-blue-600 text-white" : "text-gray-900 hover:bg-gray-50",
                )}
              >
                My Campaigns
              </button>
            </div>
          </div>
        </Card>
      ) : null}

      {tab === "find" && loading ? (
        <Card className="p-4 animate-pulse">
          <div className="h-4 w-24 rounded bg-gray-200" />
          <div className="mt-3 h-24 rounded bg-gray-200" />
        </Card>
      ) : null}
      {tab === "find" ? (
        <div className="space-y-3">
          {filteredCollabs.length ? (
            filteredCollabs.map((c) => {
              const society = c.societyId ? societies.find((s) => s.id === c.societyId) : undefined;
              return (
                <Card key={c.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={cn("rounded-full border px-2.5 py-1 text-xs font-extrabold", collabTypeBadgeClass(c.type))}>
                          {collabTypeLabel(c.type)}
                        </span>
                        {society ? (
                          <span className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600">
                            <span className="flex h-6 w-6 items-center justify-center rounded-xl bg-gray-50">{society.coverEmoji ?? "🏫"}</span>
                            {society.name}
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-2 text-sm font-extrabold text-gray-900">{c.title}</div>
                      <div className="mt-1 text-sm text-gray-600">{c.description}</div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {c.rolesNeeded.map((r) => (
                      <Chip key={r} className="bg-blue-50 text-blue-800 border-blue-200">
                        {r}
                      </Chip>
                    ))}
                  </div>

                  {c.deadline ? (
                    <div className="mt-3">
                      <Chip className="bg-emerald-50 text-emerald-800 border-emerald-200">
                        Deadline: {formatDeadline(c.deadline)}
                      </Chip>
                    </div>
                  ) : null}

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Button variant="secondary" onClick={() => showToast("info", "Message UI demo")}>
                      Message (UI)
                    </Button>
                    <Button onClick={() => { setApplyCollab(c); setApplyWhy(""); setApplyWhyError(null); }}>
                      Apply
                    </Button>
                  </div>
                </Card>
              );
            })
          ) : (
            <Card className="p-4">
              <div className="text-sm font-semibold text-gray-900">No collabs match your filters</div>
              <div className="mt-1 text-sm text-gray-600">Try changing the search keywords or chips.</div>
            </Card>
          )}
        </div>
      ) : null}

      {tab === "opportunities" ? (
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Events looking for volunteers</div>
            <div className="space-y-3">
              {volunteerRolesFromEvents.length ? (
                volunteerRolesFromEvents.map(({ event, role }) => (
                  <Card key={role.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-gray-900">{event.title}</div>
                        <div className="mt-1 text-xs font-semibold text-gray-600">{event.dateLabel ?? event.date.toDate().toLocaleDateString()}</div>
                        <div className="mt-2 text-sm font-semibold text-gray-900">{role.title}</div>
                      </div>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-xs font-extrabold border",
                          role.status === "open"
                            ? "bg-teal-100 text-teal-800 border-teal-200"
                            : "bg-gray-100 text-gray-700 border-gray-200",
                        )}
                      >
                        {role.status === "open" ? "Open" : "Filled"}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {role.skillsRequired.length ? (
                        role.skillsRequired.map((s) => (
                          <Chip key={s} className="bg-blue-50 text-blue-800 border-blue-200">
                            {s}
                          </Chip>
                        ))
                      ) : (
                        <Chip className="bg-gray-50 text-gray-700 border-gray-200">No skills</Chip>
                      )}
                    </div>

                    <div className="mt-3">
                      <Chip className="bg-emerald-50 text-emerald-800 border-emerald-200">
                        {Math.max(0, role.spotsTotal - role.spotsFilled)} of {role.spotsTotal} spots left
                      </Chip>
                    </div>

                    <div className="mt-4">
                      {role.status === "open" ? (
                        <Button
                          className="w-full"
                          onClick={() => {
                            setApplyVolunteer({ event, role });
                            setVolunteerExp("");
                            setVolunteerExpError(null);
                          }}
                        >
                          Apply as Volunteer
                        </Button>
                      ) : (
                        <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-center text-xs font-semibold text-gray-600">
                          Filled
                        </div>
                      )}
                    </div>
                  </Card>
                ))
              ) : (
                <Card className="p-4">
                  <div className="text-sm font-semibold text-gray-900">No volunteer roles found</div>
                </Card>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Open startup slots in upcoming events</div>
            <div className="space-y-3">
              {startupSlotsFromEvents.length ? (
                startupSlotsFromEvents.map(({ event, slot }) => (
                  <Card key={slot.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-gray-900">{event.title}</div>
                        <div className="mt-1 text-xs font-semibold text-gray-600">{event.dateLabel ?? event.date.toDate().toLocaleDateString()}</div>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="text-xl">{slot.type === "food" ? "🍔" : slot.type === "photography" ? "📸" : "✨"}</div>
                          <div className="text-sm font-semibold text-gray-900">{slot.title}</div>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-xs font-extrabold border",
                          slot.status === "open"
                            ? "bg-amber-100 text-amber-800 border-amber-200"
                            : "bg-gray-100 text-gray-700 border-gray-200",
                        )}
                      >
                        {slot.status === "open" ? "Open" : "Filled"}
                      </span>
                    </div>

                    <div className="mt-3 text-sm text-gray-600">{slot.description}</div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <Chip className="bg-amber-50 text-amber-900 border-amber-200">
                        {typeof slot.fee === "number" && slot.fee > 0
                          ? `Keep ₹${slot.fee}`
                          : typeof slot.revenueShare === "number"
                            ? `Keep ${slot.revenueShare}% of revenue`
                            : "Earnings available"}
                      </Chip>
                      <Chip className="bg-blue-50 text-blue-800 border-blue-200">
                        {Math.max(0, slot.spotsTotal - slot.spotsFilled)} spots available
                      </Chip>
                    </div>

                    <div className="mt-4">
                      {slot.status === "open" ? (
                        <Button
                          className="w-full"
                          onClick={() => {
                            setPitchSlot({ event, slot });
                            setStartupName("");
                            setStartupPitch("");
                            setStartupPitchError(null);
                          }}
                        >
                          Pitch Your Startup
                        </Button>
                      ) : (
                        <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-center text-xs font-semibold text-gray-600">
                          Filled
                        </div>
                      )}
                    </div>
                  </Card>
                ))
              ) : (
                <Card className="p-4">
                  <div className="text-sm font-semibold text-gray-900">No startup slots found</div>
                </Card>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {tab === "sponsorships" ? (
        <div className="space-y-4">
          {sponsorshipView === "find" ? (
            <div className="space-y-4">
              <Card className="p-4">
                <div className="text-sm font-semibold text-gray-900">Connect your club with brands</div>
                <div className="mt-1 text-sm text-gray-600">
                  Discover sponsors looking to support student events — and post requests to kickstart deals.
                </div>

                <div className="mt-4">
                  <Link to="/sponsorships/create">
                    <Button className="w-full">Post a sponsorship request</Button>
                  </Link>
                </div>
              </Card>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["brand", "Brand"],
                    ["local_business", "Local Business"],
                    ["alumni", "Alumni Network"],
                    ["corporate", "Corporate"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedSponsorCategory(key)}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-xs font-extrabold transition",
                      selectedSponsorCategory === key
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {sponsorDiscovery.map((sp) => (
                  <Card key={sp.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-gray-900">{sp.sponsorName}</div>
                        <div className="mt-1 text-xs font-semibold text-gray-600">{sp.sponsorType.replace("_", " ")}</div>
                      </div>
                      <Chip className="bg-amber-50 text-amber-900 border-amber-200">
                        ₹{sp.dealValue ? `${Math.round(sp.dealValue * 0.8).toLocaleString()}–${Math.round(sp.dealValue * 1.2).toLocaleString()}` : "15k–50k"}
                      </Chip>
                    </div>
                    <div className="mt-4">
                      <Button variant="secondary" className="w-full" onClick={() => showToast("info", "Sponsor profile UI demo")}>
                        View Profile
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {!adminSocietyIds.length ? (
                <Card className="p-4">
                  <div className="text-sm font-semibold text-gray-900">Society admin only</div>
                  <div className="mt-1 text-sm text-gray-600">You can manage deals once you&apos;re an admin of a society.</div>
                </Card>
              ) : visibleSponsorships.length ? (
                <div className="space-y-3">
                  {visibleSponsorships.map((sp) => {
                    const status = dealStatusOverrides[sp.id] ?? sp.status;
                    const badgeClass =
                      status === "proposed"
                        ? "bg-amber-100 text-amber-800 border-amber-200"
                        : status === "negotiating"
                          ? "bg-teal-100 text-teal-800 border-teal-200"
                          : status === "confirmed"
                            ? "bg-green-100 text-green-800 border-green-200"
                            : status === "completed"
                              ? "bg-gray-100 text-gray-700 border-gray-200"
                              : "bg-red-100 text-red-800 border-red-200";

                    const statusText =
                      status === "proposed"
                        ? "Proposed"
                        : status === "negotiating"
                          ? "Negotiating"
                          : status === "confirmed"
                            ? "Confirmed"
                            : status === "completed"
                              ? "Completed"
                              : status === "rejected"
                                ? "Rejected"
                                : status;

                    return (
                      <Card key={sp.id} className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-sm font-extrabold text-gray-900">{sp.sponsorName}</div>
                            <div className="mt-1 text-xs font-semibold text-gray-600">{sp.sponsorType.replace("_", " ")}</div>
                          </div>
                          <span className={cn("rounded-full border px-2.5 py-1 text-xs font-extrabold", badgeClass)}>
                            {statusText}
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <Chip className="bg-blue-50 text-blue-800 border-blue-200">
                            {sp.dealType.replace("_", " ")}
                            {typeof sp.dealValue === "number" ? ` • ₹${sp.dealValue.toLocaleString()}` : ""}
                          </Chip>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-2">
                          <div className="col-span-1">
                            <div className="text-[11px] font-semibold text-gray-500">Update Status</div>
                            <select
                              className="mt-1 h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none"
                              value={status}
                              onChange={(e) => {
                                const next = e.target.value as Sponsorship["status"];
                                setDealStatusOverrides((prev) => ({ ...prev, [sp.id]: next }));
                              }}
                            >
                              {(["proposed", "negotiating", "confirmed", "completed", "rejected"] as Sponsorship["status"][]).map(
                                (s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ),
                              )}
                            </select>
                          </div>
                          <div className="col-span-1">
                            <div className="text-[11px] font-semibold text-gray-500">&nbsp;</div>
                            <Button
                              variant="secondary"
                              className="w-full"
                              onClick={() => setExpandedDealId((cur) => (cur === sp.id ? null : sp.id))}
                            >
                              {expandedDealId === sp.id ? "Hide Details" : "View Details"}
                            </Button>
                          </div>
                        </div>

                        {expandedDealId === sp.id ? (
                          <div className="mt-4 space-y-2">
                            <div className="text-sm font-semibold text-gray-900">Deal info</div>
                            <div className="text-sm text-gray-600">{sp.description}</div>
                            <div className="text-sm font-semibold text-gray-900">Benefits</div>
                            <div className="flex flex-wrap gap-2">
                              {sp.benefits.map((b) => (
                                <Chip key={b} className="bg-white border-gray-200 text-gray-700">
                                  {b}
                                </Chip>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <Card className="p-4">
                  <div className="text-sm font-semibold text-gray-900">No sponsorship deals yet</div>
                  <div className="mt-1 text-sm text-gray-600">Post a request to get started.</div>
                  <div className="mt-4">
                    <Link to="/sponsorships/create">
                      <Button className="w-full">Post a deal request</Button>
                    </Link>
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>
      ) : null}

      {tab === "marketing" ? (
        <div className="space-y-4">
          {marketingView === "discover" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["all", "All"],
                    ["events", "Events"],
                    ["countdowns", "Countdowns"],
                    ["polls", "Polls"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMarketingFilter(key)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold transition",
                      marketingFilter === key
                        ? "border-teal-600 bg-teal-600 text-white"
                        : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {visibleCampaigns.length ? (
                  visibleCampaigns.map((c) => <CampaignCard key={c.id} campaign={c} />)
                ) : (
                  <Card className="p-4">
                    <div className="text-sm font-semibold text-gray-900">No campaigns match</div>
                    <div className="mt-1 text-sm text-gray-600">Try another filter.</div>
                  </Card>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {!adminSocietyIds.length ? (
                <Card className="p-4">
                  <div className="text-sm font-semibold text-gray-900">Club admins only</div>
                  <div className="mt-1 text-sm text-gray-600">Create and manage campaigns once you&apos;re an admin.</div>
                </Card>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">My Campaigns</div>
                      <div className="mt-1 text-xs font-semibold text-gray-600">Mock stats and local-only interactions</div>
                    </div>
                    <Link to="/marketing/create">
                      <Button>Create Campaign</Button>
                    </Link>
                  </div>

                  <div className="space-y-3">
                    {campaigns
                      .filter((c) => adminSocietyIds.includes(c.societyId))
                      .map((c) => (
                        <Card key={c.id} className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-sm font-extrabold text-gray-900">{c.title}</div>
                              <div className="mt-1 text-xs font-semibold text-gray-600">
                                {c.startDate.toDate().toLocaleDateString()} – {c.endDate.toDate().toLocaleDateString()}
                              </div>
                            </div>
                            <Chip className="bg-blue-50 text-blue-800 border-blue-200">{c.type.replace("_", " ")}</Chip>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <Chip
                              className={cn(
                                c.status === "active"
                                  ? "bg-green-100 text-green-800 border-green-200"
                                  : c.status === "draft"
                                    ? "bg-amber-100 text-amber-800 border-amber-200"
                                    : "bg-gray-100 text-gray-700 border-gray-200",
                              )}
                            >
                              {c.status}
                            </Chip>
                            <Chip className="bg-white border-gray-200 text-gray-700">Impressions: {c.impressions}</Chip>
                            <Chip className="bg-white border-gray-200 text-gray-700">Clicks: {c.clicks}</Chip>
                          </div>

                          <div className="mt-4">
                            <Link to={`/marketing/${c.id}`}>
                              <Button variant="secondary" className="w-full">
                                View Details (UI)
                              </Button>
                            </Link>
                          </div>
                        </Card>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : null}

      {/* FAB for posting a collab (kept above bottom nav) */}
      {tab === "find" ? (
        <div className="fixed inset-x-0 bottom-20 z-40 mx-auto w-full max-w-[430px] px-4">
          <Button
            className="w-full rounded-2xl bg-purple-600 hover:bg-purple-700"
            onClick={() => navigate("/collaborations/create")}
          >
            Post a Collab
          </Button>
        </div>
      ) : null}

      {/* Bottom sheet: apply to collab */}
      <BottomSheet
        isOpen={applyCollab !== null}
        onClose={() => setApplyCollab(null)}
        title={applyCollab ? `Apply: ${applyCollab.title}` : "Apply"}
      >
        {applyCollab ? (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-900">{collabTypeLabel(applyCollab.type)}</div>
            <div className="text-sm text-gray-600">{applyCollab.description}</div>
            <div className="flex flex-wrap gap-2">
              {applyCollab.rolesNeeded.map((r) => (
                <Chip key={r} className="bg-blue-50 text-blue-800 border-blue-200">
                  {r}
                </Chip>
              ))}
            </div>
            {applyCollab.deadline ? (
              <Chip className="bg-emerald-50 text-emerald-800 border-emerald-200">
                Deadline: {formatDeadline(applyCollab.deadline)}
              </Chip>
            ) : null}

            <div>
              <div className="text-xs font-semibold text-gray-600">Why are you a good fit?</div>
              <textarea
                value={applyWhy}
                onChange={(e) => setApplyWhy(e.target.value)}
                placeholder="Tell us why you&apos;re a great fit..."
                className="mt-1 min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              />
              {applyWhyError ? (
                <div className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {applyWhyError}
                </div>
              ) : null}
            </div>

            <Button
              className="w-full"
              onClick={async () => {
                if (!applyWhy.trim()) {
                  setApplyWhyError("This field is required.");
                  return;
                }
                try {
                  if (user && applyCollab) {
                    await updateDoc(doc(db, "collaborations", applyCollab.id), {
                      applicants: arrayUnion(user.uid),
                    });
                  }
                  setApplyCollab(null);
                  setApplyWhy("");
                  setApplyWhyError(null);
                  showToast("success", "Application submitted!");
                } catch {
                  showToast("error", "Could not submit application.");
                }
              }}
            >
              Submit
            </Button>
          </div>
        ) : null}
      </BottomSheet>

      {/* Bottom sheet: apply as volunteer */}
      <BottomSheet
        isOpen={applyVolunteer !== null}
        onClose={() => setApplyVolunteer(null)}
        title={applyVolunteer ? `Apply: ${applyVolunteer.role.title}` : "Apply"}
      >
        {applyVolunteer ? (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-900">{applyVolunteer.event.title}</div>
            <div className="text-sm text-gray-600">{applyVolunteer.role.description}</div>

            <div className="flex flex-wrap gap-2">
              {applyVolunteer.role.skillsRequired.length ? (
                applyVolunteer.role.skillsRequired.map((s) => (
                  <Chip key={s} className="bg-blue-50 text-blue-800 border-blue-200">
                    {s}
                  </Chip>
                ))
              ) : (
                <Chip className="bg-gray-50 text-gray-700 border-gray-200">No skills required</Chip>
              )}
            </div>

            <div>
              <div className="text-xs font-semibold text-gray-600">Tell us about your relevant experience</div>
              <textarea
                value={volunteerExp}
                onChange={(e) => setVolunteerExp(e.target.value)}
                placeholder="What have you done before that matches this role?"
                className="mt-1 min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              />
              {volunteerExpError ? (
                <div className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {volunteerExpError}
                </div>
              ) : null}
            </div>

            <Button
              className="w-full"
              onClick={async () => {
                if (!volunteerExp.trim()) {
                  setVolunteerExpError("This field is required.");
                  return;
                }
                try {
                  if (user && applyVolunteer) {
                    await addDoc(collection(db, "events", applyVolunteer.event.id, "volunteerApplications"), {
                      userId: user.uid,
                      roleId: applyVolunteer.role.id,
                      message: volunteerExp.trim(),
                      createdAt: Timestamp.now(),
                    });
                  }
                  setApplyVolunteer(null);
                  setVolunteerExp("");
                  setVolunteerExpError(null);
                  showToast("success", "Volunteer application submitted!");
                } catch {
                  showToast("error", "Could not submit volunteer application.");
                }
              }}
            >
              Submit
            </Button>
          </div>
        ) : null}
      </BottomSheet>

      {/* Bottom sheet: pitch startup */}
      <BottomSheet
        isOpen={pitchSlot !== null}
        onClose={() => setPitchSlot(null)}
        title={pitchSlot ? `Pitch: ${pitchSlot.slot.title}` : "Pitch"}
      >
        {pitchSlot ? (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-900">{pitchSlot.event.title}</div>
            <div className="text-sm text-gray-600">{pitchSlot.slot.description}</div>

            <div>
              <div className="text-xs font-semibold text-gray-600">Startup name</div>
              <input
                value={startupName}
                onChange={(e) => setStartupName(e.target.value)}
                className="mt-1 h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                placeholder="Your startup name"
              />
            </div>

            <div>
              <div className="text-xs font-semibold text-gray-600">Your pitch / what you offer</div>
              <textarea
                value={startupPitch}
                onChange={(e) => setStartupPitch(e.target.value)}
                placeholder="What do you offer, and how will you engage attendees?"
                className="mt-1 min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              />
              {startupPitchError ? (
                <div className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {startupPitchError}
                </div>
              ) : null}
            </div>

            <Button
              className="w-full"
              onClick={async () => {
                if (!startupName.trim()) {
                  setStartupPitchError("Please enter a startup name.");
                  return;
                }
                if (!startupPitch.trim()) {
                  setStartupPitchError("Please enter your pitch.");
                  return;
                }
                try {
                  if (user && pitchSlot) {
                    const updatedSlots = pitchSlot.event.startupSlots.map((slot) =>
                      slot.id === pitchSlot.slot.id
                        ? {
                            ...slot,
                            applicants: [
                              ...slot.applicants,
                              {
                                userId: user.uid,
                                startupName: startupName.trim(),
                                pitch: startupPitch.trim(),
                                appliedAt: Timestamp.now(),
                              },
                            ],
                          }
                        : slot
                    );
                    await updateDoc(doc(db, "events", pitchSlot.event.id), { startupSlots: updatedSlots });
                  }
                  setPitchSlot(null);
                  setStartupName("");
                  setStartupPitch("");
                  setStartupPitchError(null);
                  showToast("success", "Startup pitch submitted!");
                } catch {
                  showToast("error", "Could not submit startup pitch.");
                }
              }}
            >
              Submit
            </Button>
          </div>
        ) : null}
      </BottomSheet>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

