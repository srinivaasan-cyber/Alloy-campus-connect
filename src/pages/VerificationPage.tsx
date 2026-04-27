import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/layout/PhoneFrame";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";

export default function VerificationPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");

  const canContinue = useMemo(() => code.trim().length >= 4, [code]);

  return (
    <PhoneFrame>
      <div className="px-4 pt-10 pb-8">
        <div className="mx-auto max-w-sm">
          <div className="text-xl font-extrabold text-gray-900">Verification</div>
          <div className="mt-1 text-sm text-gray-600">
            UI-only — enter any 4 digits.
          </div>

          <Card className="mt-6 p-4">
            <div className="text-sm font-semibold text-gray-900">Enter code</div>
            <div className="mt-3">
              <Input
                value={code}
                onChange={(e) =>
                  setCode(e.target.value.replace(/[^\d]/g, "").slice(0, 6))
                }
                placeholder="1234"
                inputMode="numeric"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => navigate("/college-selection")}>
                Back
              </Button>
              <Button disabled={!canContinue} onClick={() => navigate("/home")}>
                Enter app
              </Button>
            </div>

            <button className="mt-4 w-full text-center text-xs font-semibold text-gray-600 hover:underline">
              Resend code (UI)
            </button>
          </Card>
        </div>
      </div>
    </PhoneFrame>
  );
}

