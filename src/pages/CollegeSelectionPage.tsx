import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/layout/PhoneFrame";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { colleges } from "../data";
import { cn } from "../utils/cn";

export default function CollegeSelectionPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>("c1");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return colleges;
    return colleges.filter(
      (c) => c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <PhoneFrame>
      <div className="px-4 pt-8 pb-8">
        <div className="mx-auto max-w-sm">
          <div className="text-xl font-extrabold text-gray-900">Pick your college</div>
          <div className="mt-1 text-sm text-gray-600">
            Email is already verified via the login link.
          </div>

          <div className="mt-4">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search college or city"
            />
          </div>

          <div className="mt-4 space-y-3">
            {filtered.map((c) => {
              const selected = c.id === selectedId;
              return (
                <Card
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className={cn("p-4", selected && "ring-2 ring-blue-200")}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-gray-900">
                        {c.name}
                      </div>
                      <div className="truncate text-xs text-gray-600">{c.city}</div>
                    </div>
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-sm font-extrabold shadow-sm",
                        selected ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-900",
                      )}
                    >
                      ✓
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={() => navigate("/login")}>
              Back
            </Button>
            <Button
              onClick={() => {
                localStorage.setItem("campusConnectSelectedCollegeId", selectedId);
                navigate("/profile-details");
              }}
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

