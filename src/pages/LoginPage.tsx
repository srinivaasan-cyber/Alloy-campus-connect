import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/layout/PhoneFrame";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card } from "../components/ui/Card";

export default function LoginPage() {
  const navigate = useNavigate();
  const [value, setValue] = useState("");

  const canContinue = useMemo(() => value.trim().length >= 3, [value]);

  return (
    <PhoneFrame>
      <div className="px-4 pt-10 pb-8">
        <div className="mx-auto max-w-sm">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 shadow-[0_20px_60px_-40px_rgba(255,255,255,0.35)]">
            <div className="text-2xl font-extrabold tracking-tight text-zinc-50">
              Campus Connect
            </div>
            <div className="mt-2 text-sm text-zinc-300">
              Discover societies, events, and collabs — with a social feed vibe.
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-semibold text-zinc-200">
                🧩 Societies
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-semibold text-zinc-200">
                📅 Events
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-semibold text-zinc-200">
                🤝 Collabs
              </span>
            </div>
          </div>

          <Card className="mt-6 p-4">
            <div className="text-sm font-semibold text-zinc-50">Log in (UI only)</div>
            <div className="mt-1 text-xs text-zinc-400">
              Enter anything — this prototype skips real authentication.
            </div>
            <div className="mt-4 space-y-3">
              <Input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Email or phone"
                inputMode="email"
              />
              <Button
                className="w-full"
                disabled={!canContinue}
                onClick={() => navigate("/college-selection")}
              >
                Continue
              </Button>
              <Button
                className="w-full"
                variant="ghost"
                onClick={() => navigate("/home")}
              >
                Skip to demo
              </Button>
            </div>
          </Card>

          <div className="mt-6 text-center text-xs text-zinc-500">
            Prototype only • No backend • Static mock data
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

