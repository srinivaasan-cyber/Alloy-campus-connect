import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendSignInLinkToEmail, type AuthError } from "firebase/auth";
import PhoneFrame from "../components/layout/PhoneFrame";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card } from "../components/ui/Card";
import { auth } from "../components/firebase";

const ALLOWED_DOMAINS = ["srmist.edu.in", "vit.ac.in", "iitm.ac.in", "annauniv.edu"] as const;
const EMAIL_KEY = "campusConnectEmailForSignIn";

function getDomain(email: string) {
  const at = email.lastIndexOf("@");
  if (at < 0) return "";
  return email.slice(at + 1).trim().toLowerCase();
}

function toMessage(err: unknown) {
  const code = (err as AuthError | undefined)?.code;
  const message = (err as AuthError | undefined)?.message;
  switch (code) {
    case "auth/invalid-email":
      return "Invalid email address";
    case "auth/operation-not-allowed":
      return "Email link sign-in is not enabled for this Firebase project.";
    case "auth/unauthorized-continue-uri":
    case "auth/invalid-continue-uri":
      return `This app URL isn't authorized for email link sign-in. Add ${window.location.origin} to Firebase Auth authorized domains, then try again.`;
    case "auth/network-request-failed":
      return "Network error. Please check your connection and try again.";
    case "auth/invalid-api-key":
      return "Firebase config error (invalid API key).";
    default:
      return `Failed to send login link. ${code ? `(${code})` : ""}${message ? ` ${message}` : ""}`.trim();
  }
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const canSend = useMemo(() => email.trim().length >= 5, [email]);

  const onSendLink = async () => {
    setError(null);
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !trimmed.includes("@")) {
      setStatus("error");
      setError("Invalid email address");
      return;
    }

    const domain = getDomain(trimmed);
    if (!ALLOWED_DOMAINS.includes(domain as (typeof ALLOWED_DOMAINS)[number])) {
      setStatus("error");
      setError("Please use your college email ID");
      return;
    }

    try {
      setStatus("sending");
      localStorage.setItem(EMAIL_KEY, trimmed);
      await sendSignInLinkToEmail(auth, trimmed, {
        url: `${window.location.origin}/verify`,
        handleCodeInApp: true,
      });
      setStatus("sent");
    } catch (e) {
      // Helpful for debugging in devtools without changing UI flow.
      // eslint-disable-next-line no-console
      console.error("sendSignInLinkToEmail failed", e);
      setStatus("error");
      setError(toMessage(e));
    }
  };

  return (
    <PhoneFrame>
      <div className="px-4 pt-10 pb-8">
        <div className="mx-auto max-w-sm">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-md">
            <div className="text-2xl font-extrabold tracking-tight text-gray-900">
              Campus Connect
            </div>
            <div className="mt-2 text-sm text-gray-600">
              Discover societies, events, and collabs — with a social feed vibe.
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-gray-200 bg-white px-3 py-1 font-semibold text-gray-900 shadow-sm">
                🧩 Societies
              </span>
              <span className="rounded-full border border-gray-200 bg-white px-3 py-1 font-semibold text-gray-900 shadow-sm">
                📅 Events
              </span>
              <span className="rounded-full border border-gray-200 bg-white px-3 py-1 font-semibold text-gray-900 shadow-sm">
                🤝 Collabs
              </span>
            </div>
          </div>

          <Card className="mt-6 p-4">
            <div className="text-sm font-semibold text-gray-900">Log in</div>
            <div className="mt-1 text-xs text-gray-600">Use your college email to receive a login link.</div>
            <div className="mt-4 space-y-3">
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                inputMode="email"
              />
              <Button
                className="w-full"
                disabled={!canSend || status === "sending"}
                onClick={onSendLink}
              >
                {status === "sending" ? "Sending…" : "Send login link"}
              </Button>

              {status === "sent" ? (
                <div className="rounded-2xl border border-blue-200 bg-blue-50 p-3 text-sm font-semibold text-blue-700">
                  Link sent. Check your inbox and open the email to finish logging in.
                </div>
              ) : null}

              {error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
                  {error}
                </div>
              ) : null}

              <Button
                className="w-full"
                variant="ghost"
                onClick={() => navigate("/home")}
              >
                Skip to demo
              </Button>
            </div>
          </Card>

          <div className="mt-6 text-center text-xs text-gray-600">
            Prototype only • No backend • Static mock data
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

