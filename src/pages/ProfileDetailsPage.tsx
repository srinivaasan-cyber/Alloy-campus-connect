import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import PhoneFrame from "../components/layout/PhoneFrame";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { auth, db } from "../components/firebase";
import { colleges } from "../data";
import { cn } from "../utils/cn";

const COLLEGE_KEY = "campusConnectSelectedCollegeId";

const interestOptions = [
  "Hackathons",
  "Workshops",
  "Dance",
  "Music",
  "Sports",
  "AI/ML",
  "Design",
  "Startups",
  "Volunteering",
  "Photography",
] as const;

export default function ProfileDetailsPage() {
  const navigate = useNavigate();
  const user = auth.currentUser;
  const email = user?.email ?? localStorage.getItem("campusConnectEmailForSignIn") ?? "";

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [department, setDepartment] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const selectedCollegeId = useMemo(() => localStorage.getItem(COLLEGE_KEY) ?? "", []);
  const selectedCollege = useMemo(
    () => colleges.find((c) => c.id === selectedCollegeId),
    [selectedCollegeId],
  );

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
  }, [navigate, user]);

  const canSave = useMemo(() => {
    return (
      Boolean(user?.uid) &&
      name.trim().length >= 2 &&
      bio.trim().length >= 4 &&
      department.trim().length >= 2 &&
      interests.length >= 1 &&
      Boolean(selectedCollegeId)
    );
  }, [bio, department, interests.length, name, selectedCollegeId, user?.uid]);

  const toggleInterest = (value: string) => {
    setInterests((prev) =>
      prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value],
    );
  };

  const onSave = async () => {
    setError(null);
    if (!user) return;
    if (!selectedCollegeId) {
      setStatus("error");
      setError("Please select a college first.");
      return;
    }
    if (!email || !email.includes("@")) {
      setStatus("error");
      setError("Email not available. Please log in again.");
      return;
    }

    try {
      setStatus("saving");
      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          email,
          name: name.trim(),
          bio: bio.trim(),
          department: department.trim(),
          interests,
          collegeId: selectedCollegeId,
          collegeName: selectedCollege?.name ?? null,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );
      navigate("/home", { replace: true });
    } catch (e) {
      setStatus("error");
      setError("Failed to save profile. Please try again.");
      // eslint-disable-next-line no-console
      console.error("Failed to save user profile", e);
    }
  };

  return (
    <PhoneFrame>
      <div className="px-4 pt-8 pb-8">
        <div className="mx-auto max-w-sm space-y-4">
          <Card className="p-4">
            <div className="text-xl font-extrabold text-gray-900">Set up your profile</div>
            <div className="mt-1 text-sm text-gray-600">
              {selectedCollege ? selectedCollege.name : "Profile details"}
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-3">
              <div>
                <div className="text-xs font-semibold text-gray-600">Email</div>
                <Input value={email} readOnly placeholder="you@college.edu" />
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-600">Name</div>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                />
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-600">Bio</div>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="A short bio (what you’re into)"
                  className="mt-1 min-h-[96px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-600">Department</div>
                <Input
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g. CSE, IT, ECE"
                />
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-600">Interests</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {interestOptions.map((opt) => {
                    const selected = interests.includes(opt);
                    return (
                      <button
                        key={opt}
                        onClick={() => toggleInterest(opt)}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-semibold transition",
                          selected
                            ? "bg-blue-600 text-white"
                            : "border border-gray-200 bg-white text-gray-900 hover:bg-gray-50",
                        )}
                        type="button"
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {interests.length ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {interests.map((i) => (
                      <Chip key={i} className="border border-blue-200 bg-blue-50 text-blue-700">
                        {i}
                      </Chip>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            {error ? (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
                {error}
              </div>
            ) : null}

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => navigate("/college-selection")}>
                Back
              </Button>
              <Button disabled={!canSave || status === "saving"} onClick={onSave}>
                {status === "saving" ? "Saving…" : "Continue"}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </PhoneFrame>
  );
}

