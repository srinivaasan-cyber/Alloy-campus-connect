import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  isSignInWithEmailLink,
  signInWithEmailLink,
  type AuthError,
} from "firebase/auth";
import PhoneFrame from "../components/layout/PhoneFrame";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { auth } from "../components/firebase";

const EMAIL_KEY = "campusConnectEmailForSignIn";

function toMessage(err: unknown) {
  const code = (err as AuthError | undefined)?.code;
  switch (code) {
    case "auth/invalid-email":
      return "Invalid email address";
    case "auth/invalid-action-code":
      return "This login link is invalid or expired";
    case "auth/expired-action-code":
      return "This login link has expired";
    default:
      return "Failed to log in. Please try again.";
  }
}

export default function VerifyPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "checking" | "needs_email" | "signing_in" | "success" | "error"
  >("checking");
  const [error, setError] = useState<string | null>(null);

  const link = useMemo(() => window.location.href, []);

  useEffect(() => {
    const saved = localStorage.getItem(EMAIL_KEY) ?? "";
    setEmail(saved);

    if (!isSignInWithEmailLink(auth, link)) {
      setStatus("error");
      setError("This is not a valid login link.");
      return;
    }

    if (!saved) {
      setStatus("needs_email");
      return;
    }

    setStatus("signing_in");
    signInWithEmailLink(auth, saved, link)
      .then(() => {
        localStorage.removeItem(EMAIL_KEY);
        setStatus("success");
        navigate("/college-selection", { replace: true });
      })
      .catch((e) => {
        setStatus("error");
        setError(toMessage(e));
      });
  }, [link, navigate]);

  const onCompleteWithEmail = async () => {
    setError(null);
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !trimmed.includes("@")) {
      setStatus("error");
      setError("Invalid email address");
      return;
    }

    try {
      setStatus("signing_in");
      await signInWithEmailLink(auth, trimmed, link);
      localStorage.removeItem(EMAIL_KEY);
      setStatus("success");
      navigate("/college-selection", { replace: true });
    } catch (e) {
      setStatus("error");
      setError(toMessage(e));
    }
  };

  return (
    <PhoneFrame>
      <div className="px-4 pt-10 pb-8">
        <div className="mx-auto max-w-sm space-y-4">
          <Card className="p-4">
            <div className="text-lg font-extrabold text-gray-900">Verifying login</div>
            <div className="mt-1 text-sm text-gray-600">
              Completing your email link sign-in.
            </div>

            {status === "needs_email" ? (
              <div className="mt-4 space-y-3">
                <div className="text-sm font-semibold text-gray-900">Confirm your email</div>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  inputMode="email"
                />
                <Button className="w-full" onClick={onCompleteWithEmail}>
                  Complete sign-in
                </Button>
              </div>
            ) : null}

            {status === "checking" || status === "signing_in" ? (
              <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-3 text-sm text-gray-600">
                Please wait…
              </div>
            ) : null}

            {error ? (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
                {error}
              </div>
            ) : null}
          </Card>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={() => navigate("/login")}>
              Back to login
            </Button>
            <Button variant="ghost" onClick={() => navigate("/home")}>
              Skip demo
            </Button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

