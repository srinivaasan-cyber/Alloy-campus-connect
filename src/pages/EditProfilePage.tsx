import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import TagInput from "../components/TagInput";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { mockUser } from "../data";

export default function EditProfilePage() {
  const navigate = useNavigate();
  const { toast, showToast, dismiss } = useToast();

  const [name, setName] = useState(mockUser.name);
  const [department, setDepartment] = useState(mockUser.department);
  const [bio, setBio] = useState(mockUser.bio);
  const [interests, setInterests] = useState(mockUser.interests);

  const initials = useMemo(() => {
    const parts = name.split(" ").filter(Boolean);
    return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase().slice(0, 2);
  }, [name]);

  const onSave = () => {
    if (name.trim().length < 3) {
      showToast("error", "Please enter your name.");
      return;
    }
    if (bio.trim().length < 10) {
      showToast("error", "Bio should be at least 10 characters.");
      return;
    }
    showToast("success", "Profile saved (UI-only).");
    navigate("/profile", { replace: true });
  };

  return (
    <div className="space-y-4 pb-8">
      <Card className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-2xl font-extrabold text-gray-900">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-gray-900">Edit Profile</div>
            <div className="mt-1 text-sm text-gray-600">UI-only prototype form (mock).</div>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="space-y-4">
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</div>
            <div className="mt-2">
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Department</div>
            <div className="mt-2">
              <Input value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="e.g. Computer Science" />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Bio</div>
            <div className="mt-2">
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                placeholder="Tell people what you&apos;re into..."
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Interests</div>
            <div className="mt-2">
              <TagInput tags={interests} onChange={setInterests} placeholder="Add an interest..." maxTags={12} />
            </div>
          </div>

          <div>
            <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={onSave}>
              Save Profile
            </Button>
          </div>
        </div>
      </Card>

      <Toast toast={toast} onClose={dismiss} />
    </div>
  );
}

