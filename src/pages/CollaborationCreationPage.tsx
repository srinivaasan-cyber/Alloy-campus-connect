import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import TagInput from "../components/TagInput";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { createCollaboration } from "../lib/firestore";
import { Timestamp } from "firebase/firestore";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useSocieties } from "../hooks/useSocieties";
import { useEvents } from "../hooks/useEvents";

type CollabType =
  | "team_recruitment"
  | "event_volunteer"
  | "startup_participation"
  | "project";

export default function CollaborationCreationPage() {
  const navigate = useNavigate();
  const { toast, showToast, dismiss } = useToast();
  const { user } = useCurrentUser();
  const { societies } = useSocieties();
  const { events } = useEvents();

  const adminSocieties = useMemo(
    () => societies.filter((s) => (user ? s.adminIds.includes(user.uid) : false)),
    [societies, user],
  );
  const upcomingEvents = useMemo(() => events.filter((e) => e.status === "upcoming"), []);

  const [type, setType] = useState<CollabType>("team_recruitment");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [societyId, setSocietyId] = useState<string>("");
  const [eventId, setEventId] = useState<string>("");

  const [rolesNeeded, setRolesNeeded] = useState<string[]>([]);
  const [skillTags, setSkillTags] = useState<string[]>([]);

  const [deadline, setDeadline] = useState<string>(""); // yyyy-mm-dd

  const onSubmit = async () => {
    if (title.trim().length < 3) {
      showToast("error", "Please enter a title.");
      return;
    }
    if (description.trim().length < 10) {
      showToast("error", "Please add a bit more detail.");
      return;
    }
    if (rolesNeeded.length === 0) {
      showToast("error", "Add at least one role needed.");
      return;
    }
    if (skillTags.length === 0) {
      showToast("error", "Add at least one skill required.");
      return;
    }

    if (!user) {
      showToast("error", "Please sign in first.");
      return;
    }
    await createCollaboration({
      type,
      title,
      description,
      postedBy: user.uid,
      societyId: societyId || undefined,
      eventId: eventId || undefined,
      rolesNeeded,
      skillTags,
      deadline: deadline ? Timestamp.fromDate(new Date(deadline)) : undefined,
      applicants: [],
      status: "open",
      createdAt: Timestamp.now(),
      tags: skillTags,
    });
    showToast("success", "Collaboration posted!");
    navigate("/collaborations?tab=find", { replace: true });
  };

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Post a Collaboration</div>
        <div className="mt-1 text-sm text-gray-600">Post your opportunity to the collaborations board.</div>
      </Card>

      <Card className="p-4">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Type</div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {(
            [
              ["team_recruitment", "Team Recruitment"],
              ["event_volunteer", "Event Volunteer"],
              ["startup_participation", "Startup Participation"],
              ["project", "Project"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setType(k)}
              className={
                type === k
                  ? "rounded-xl border border-blue-600 bg-blue-600 px-3 py-2 text-xs font-extrabold text-white"
                  : "rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-extrabold text-gray-900 hover:bg-gray-50"
              }
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</div>
          <div className="mt-2">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Need designers for a hack sprint" />
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Description</div>
          <div className="mt-2">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain what you need, timeline, and expectations..."
              className="min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        {adminSocieties.length ? (
          <div className="mt-4">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Society (optional)</div>
            <div className="mt-2">
              <select
                value={societyId}
                onChange={(e) => setSocietyId(e.target.value)}
                className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              >
                <option value="">Select a society (optional)</option>
                {adminSocieties.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Event link (optional)</div>
          <div className="mt-2">
            <select
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
            >
              <option value="">Select an upcoming event (optional)</option>
              {upcomingEvents.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Roles needed</div>
          <div className="mt-2">
            <TagInput
              tags={rolesNeeded}
              onChange={setRolesNeeded}
              placeholder="Type a role and press Enter..."
              maxTags={10}
            />
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Skills required</div>
          <div className="mt-2">
            <TagInput
              tags={skillTags}
              onChange={setSkillTags}
              placeholder="Type a skill tag and press Enter..."
              maxTags={10}
            />
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Deadline (optional)</div>
          <div className="mt-2">
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        <div className="mt-4">
          <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={onSubmit}>
            Post Collaboration
          </Button>
        </div>
      </Card>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

