import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import BottomSheetComponent from "../components/BottomSheet";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import type { StartupSlot, VolunteerRole } from "../types";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { PlaceholderMedia } from "../components/ui/PlaceholderMedia";
import VolunteerRoleCard from "../components/VolunteerRoleCard";
import StartupSlotCard from "../components/StartupSlotCard";
import { accentBg, accentText } from "../utils/accent";
import { cn } from "../utils/cn";
import { useEvent } from "../hooks/useEvent";
import { useSocieties } from "../hooks/useSocieties";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { addDoc, arrayRemove, arrayUnion, collection, doc, Timestamp, updateDoc } from "firebase/firestore";
import { db } from "../components/firebase";

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { event, loading } = useEvent(id);
  const { societies } = useSocieties();
  const { user } = useCurrentUser();
  const society = useMemo(
    () => (event ? societies.find((s) => s.id === event.societyId) : undefined),
    [event, societies],
  );
  const [rsvped, setRsvped] = useState(false);
  const [involveTab, setInvolveTab] = useState<"Volunteer Roles" | "Startup Slots">("Volunteer Roles");

  const { toast, showToast, dismiss } = useToast();

  const [selectedRole, setSelectedRole] = useState<VolunteerRole | null>(null);
  const [whyFit, setWhyFit] = useState("");
  const [whyFitError, setWhyFitError] = useState<string | null>(null);

  const [selectedSlot, setSelectedSlot] = useState<StartupSlot | null>(null);
  const [startupName, setStartupName] = useState("");
  const [slotPitch, setSlotPitch] = useState("");
  const [slotError, setSlotError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedRole) return;
    setWhyFit("");
    setWhyFitError(null);
  }, [selectedRole]);

  useEffect(() => {
    if (!selectedSlot) return;
    setStartupName("");
    setSlotPitch("");
    setSlotError(null);
  }, [selectedSlot]);

  if (loading) {
    return <div className="flex justify-center py-8 text-sm text-gray-600">Loading event...</div>;
  }

  if (!event || !society) {
    return (
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Event not found</div>
        <div className="mt-2">
          <Button onClick={() => navigate("/events")}>Back to events</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4 pb-8">
      <PlaceholderMedia
        emoji={event.bannerEmoji ?? "🎉"}
        accent={event.accent ?? society.accent ?? "cyan"}
        className="h-40 w-full"
        label={`${event.dateLabel ?? ""} ${event.timeLabel ? `• ${event.timeLabel}` : ""}`.trim()}
      />

      <Card className="p-4">
        <div className="text-lg font-extrabold text-gray-900">{event.title}</div>
        <div className="mt-2 text-sm text-gray-600">{event.description}</div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Chip className={cn("ring-1", accentBg(event.accent), accentText(event.accent))}>
            {event.location}
          </Chip>
          {event.dateLabel ? <Chip>{event.dateLabel}</Chip> : null}
          {event.timeLabel ? <Chip>{event.timeLabel}</Chip> : null}
          {event.tags.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            onClick={async () => {
              if (!user) return;
              const next = !rsvped;
              setRsvped(next);
              try {
                await updateDoc(doc(db, "events", event.id), {
                  attendeeIds: next ? arrayUnion(user.uid) : arrayRemove(user.uid),
                });
                await updateDoc(doc(db, "users", user.uid), {
                  eventHistory: arrayUnion({
                    eventId: event.id,
                    role: "attendee",
                    status: next ? "registered" : "cancelled",
                    date: Timestamp.now(),
                  }),
                });
              } catch {
                setRsvped(!next);
              }
            }}
          >
            {rsvped ? "RSVP’d" : "RSVP"}
          </Button>
          <Link to={`/society/${society.id}`} className="w-full">
            <Button className="w-full">View society</Button>
          </Link>
        </div>
      </Card>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Get Involved</div>
          <Link
            to="/collaborations?tab=opportunities"
            className="shrink-0 text-xs font-semibold text-gray-600 hover:underline"
          >
            See all volunteer opportunities →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(["Volunteer Roles", "Startup Slots"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setInvolveTab(t)}
              className={cn(
                "rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50",
                involveTab === t ? "border-teal-600 bg-teal-600 text-white hover:bg-teal-700" : "",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {involveTab === "Volunteer Roles" ? (
          event.volunteerRoles?.length ? (
            <div className="space-y-3">
              {event.volunteerRoles.map((role) => (
                <VolunteerRoleCard
                  key={role.id}
                  role={role}
                  onApply={() => setSelectedRole(role)}
                />
              ))}
            </div>
          ) : (
            <Card className="p-4">
              <div className="text-sm font-semibold text-gray-900">No volunteer roles for this event yet.</div>
            </Card>
          )
        ) : event.startupSlots?.length ? (
          <div className="space-y-3">
            {event.startupSlots.map((slot) => (
              <StartupSlotCard key={slot.id} slot={slot} onPitch={() => setSelectedSlot(slot)} />
            ))}
          </div>
        ) : (
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900">No startup participation slots for this event.</div>
          </Card>
        )}
      </div>

      {/* Apply as volunteer */}
      <BottomSheetComponent
        isOpen={selectedRole !== null}
        onClose={() => setSelectedRole(null)}
        title={selectedRole?.title}
      >
        {selectedRole ? (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-900">{selectedRole.title}</div>
            <div className="text-sm text-gray-600">{selectedRole.description}</div>

            <div>
              <div className="text-xs font-semibold text-gray-600">Why are you a good fit?</div>
              <textarea
                value={whyFit}
                onChange={(e) => setWhyFit(e.target.value)}
                placeholder="Tell us about your relevant experience..."
                className="mt-1 min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              />
              {whyFitError ? (
                <div className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {whyFitError}
                </div>
              ) : null}
            </div>

            <Button
              className="w-full"
              onClick={async () => {
                if (!whyFit.trim()) {
                  setWhyFitError("Please enter why you’re a good fit.");
                  return;
                }
                try {
                  if (user) {
                    await addDoc(collection(db, "events", event.id, "volunteerApplications"), {
                      userId: user.uid,
                      roleId: selectedRole.id,
                      message: whyFit.trim(),
                      createdAt: Timestamp.now(),
                    });
                  }
                  showToast("success", "Volunteer application submitted!");
                  setSelectedRole(null);
                } catch {
                  showToast("error", "Could not submit application. Try again.");
                }
              }}
            >
              Submit
            </Button>
          </div>
        ) : null}
      </BottomSheetComponent>

      {/* Pitch for startup slot */}
      <BottomSheetComponent
        isOpen={selectedSlot !== null}
        onClose={() => setSelectedSlot(null)}
        title={selectedSlot?.title}
      >
        {selectedSlot ? (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-gray-900">{selectedSlot.title}</div>
            <div className="text-sm text-gray-600">{selectedSlot.description}</div>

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
              <div className="text-xs font-semibold text-gray-600">Pitch for this slot</div>
              <textarea
                value={slotPitch}
                onChange={(e) => setSlotPitch(e.target.value)}
                placeholder="What you offer and how you’ll engage attendees"
                className="mt-1 min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              />
              {slotError ? (
                <div className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {slotError}
                </div>
              ) : null}
            </div>

            <Button
              className="w-full"
              onClick={async () => {
                if (!startupName.trim()) {
                  setSlotError("Please enter a startup name.");
                  return;
                }
                if (!slotPitch.trim()) {
                  setSlotError("Please enter your pitch.");
                  return;
                }
                try {
                  if (user) {
                    await updateDoc(doc(db, "events", event.id), {
                      startupSlots: event.startupSlots.map((slot) =>
                        slot.id === selectedSlot.id
                          ? {
                              ...slot,
                              applicants: [
                                ...slot.applicants,
                                {
                                  userId: user.uid,
                                  startupName: startupName.trim(),
                                  pitch: slotPitch.trim(),
                                  appliedAt: Timestamp.now(),
                                },
                              ],
                            }
                          : slot
                      ),
                    });
                  }
                  showToast("success", "Startup pitch submitted!");
                  setSelectedSlot(null);
                } catch {
                  showToast("error", "Could not submit pitch. Try again.");
                }
              }}
            >
              Submit
            </Button>
          </div>
        ) : null}
      </BottomSheetComponent>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

