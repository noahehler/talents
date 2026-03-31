"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Status = "engaged" | "married" | null;

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Step 1 fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Step 2
  const [status, setStatus] = useState<Status>(null);

  // Step 3a (engaged)
  const [weddingDate, setWeddingDate] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [householdName, setHouseholdName] = useState("");

  // Step 3b (married)
  const [joinExisting, setJoinExisting] = useState(false);
  const [marriedHouseholdName, setMarriedHouseholdName] = useState("");
  const [inviteCode, setInviteCode] = useState("");

  // Step 4
  const [resultInviteCode, setResultInviteCode] = useState("");

  const inputClass =
    "w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20";

  const canProceedStep1 =
    name.trim() && email.trim() && password.trim() && password.length >= 8;

  const canProceedStep3 =
    status === "engaged"
      ? weddingDate && householdName.trim()
      : joinExisting
        ? inviteCode.trim()
        : marriedHouseholdName.trim();

  async function handleSubmit() {
    setError("");
    setLoading(true);

    try {
      const body: Record<string, string> = {
        name,
        email,
        password,
        status: status!,
      };

      if (status === "engaged") {
        body.householdName = householdName;
        body.weddingDate = new Date(weddingDate).toISOString();
      } else {
        if (joinExisting) {
          body.inviteCode = inviteCode;
        } else {
          body.householdName = marriedHouseholdName;
        }
      }

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setLoading(false);
        return;
      }

      setResultInviteCode(data.inviteCode || "");
      setStep(4);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Progress indicator */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`h-2 rounded-full transition-all duration-300 ${
              s === step
                ? "w-8 bg-[var(--primary)]"
                : s < step
                  ? "w-8 bg-indigo-300"
                  : "w-2 bg-[var(--border)]"
            }`}
          />
        ))}
      </div>

      {/* Step 1: Tell us about you */}
      {step === 1 && (
        <>
          <h1 className="mb-1 text-2xl font-bold">Tell us about you</h1>
          <p className="mb-8 text-sm text-[var(--text-muted)]">
            Create your Talents account
          </p>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-[var(--text)]"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-[var(--text)]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-[var(--text)]"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
              />
              {password && password.length < 8 && (
                <p className="mt-1 text-xs text-red-500">
                  Password must be at least 8 characters
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={!canProceedStep1}
              onClick={() => {
                setError("");
                setStep(2);
              }}
              className="w-full rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Continue
            </button>
          </div>
        </>
      )}

      {/* Step 2: What's your status? */}
      {step === 2 && (
        <>
          <h1 className="mb-1 text-2xl font-bold">What&apos;s your status?</h1>
          <p className="mb-8 text-sm text-[var(--text-muted)]">
            This helps us tailor your experience
          </p>

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setStatus("engaged");
                setError("");
                setStep(3);
              }}
              className={`w-full rounded-xl border-2 p-6 text-left transition hover:border-[var(--primary)] hover:shadow-md ${
                status === "engaged"
                  ? "border-[var(--primary)] bg-indigo-50 shadow-md"
                  : "border-[var(--border)]"
              }`}
            >
              <div className="mb-2 text-3xl">&#x1F48D;</div>
              <div className="text-lg font-semibold text-[var(--text)]">
                We&apos;re Engaged
              </div>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Start preparing your finances before the big day
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setStatus("married");
                setError("");
                setStep(3);
              }}
              className={`w-full rounded-xl border-2 p-6 text-left transition hover:border-[var(--primary)] hover:shadow-md ${
                status === "married"
                  ? "border-[var(--primary)] bg-indigo-50 shadow-md"
                  : "border-[var(--border)]"
              }`}
            >
              <div className="mb-2 text-3xl">&#x1F491;</div>
              <div className="text-lg font-semibold text-[var(--text)]">
                We&apos;re Married
              </div>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Jump right into managing money together
              </p>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-6 w-full text-center text-sm font-medium text-[var(--text-muted)] hover:text-[var(--primary)]"
          >
            Back
          </button>
        </>
      )}

      {/* Step 3a: Engaged — Wedding Details */}
      {step === 3 && status === "engaged" && (
        <>
          <h1 className="mb-1 text-2xl font-bold">Wedding Details</h1>
          <p className="mb-8 text-sm text-[var(--text-muted)]">
            Tell us a little about your upcoming celebration
          </p>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="weddingDate"
                className="mb-1.5 block text-sm font-medium text-[var(--text)]"
              >
                Wedding Date
              </label>
              <input
                id="weddingDate"
                type="date"
                required
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="partnerName"
                className="mb-1.5 block text-sm font-medium text-[var(--text)]"
              >
                Partner&apos;s Name
                <span className="ml-1 font-normal text-[var(--text-muted)]">
                  (for the invite)
                </span>
              </label>
              <input
                id="partnerName"
                type="text"
                placeholder="Their name"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="engagedHousehold"
                className="mb-1.5 block text-sm font-medium text-[var(--text)]"
              >
                Household Name
              </label>
              <input
                id="engagedHousehold"
                type="text"
                required
                placeholder='e.g. "The Smiths"'
                value={householdName}
                onChange={(e) => setHouseholdName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="rounded-lg border border-indigo-100 bg-indigo-50/50 p-4 text-sm text-[var(--text-muted)]">
              Your partner will get an invite code to join. Until your wedding
              date, you&apos;ll each have your own private dashboard.
            </div>

            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}

            <button
              type="button"
              disabled={!canProceedStep3 || loading}
              onClick={handleSubmit}
              className="w-full rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-6 w-full text-center text-sm font-medium text-[var(--text-muted)] hover:text-[var(--primary)]"
          >
            Back
          </button>
        </>
      )}

      {/* Step 3b: Married — Household or Join */}
      {step === 3 && status === "married" && (
        <>
          <h1 className="mb-1 text-2xl font-bold">Set up your household</h1>
          <p className="mb-8 text-sm text-[var(--text-muted)]">
            Create a new household or join your partner&apos;s
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setJoinExisting(false)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  !joinExisting
                    ? "border-[var(--primary)] bg-indigo-50 text-[var(--primary)]"
                    : "border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-200"
                }`}
              >
                Create Household
              </button>
              <button
                type="button"
                onClick={() => setJoinExisting(true)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  joinExisting
                    ? "border-[var(--primary)] bg-indigo-50 text-[var(--primary)]"
                    : "border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-200"
                }`}
              >
                Join Existing
              </button>
            </div>

            {!joinExisting ? (
              <div>
                <label
                  htmlFor="marriedHousehold"
                  className="mb-1.5 block text-sm font-medium text-[var(--text)]"
                >
                  Household Name
                </label>
                <input
                  id="marriedHousehold"
                  type="text"
                  required
                  placeholder='e.g. "The Smiths"'
                  value={marriedHouseholdName}
                  onChange={(e) => setMarriedHouseholdName(e.target.value)}
                  className={inputClass}
                />
              </div>
            ) : (
              <div>
                <label
                  htmlFor="inviteCode"
                  className="mb-1.5 block text-sm font-medium text-[var(--text)]"
                >
                  Invite Code
                </label>
                <input
                  id="inviteCode"
                  type="text"
                  required
                  placeholder="Paste the code your partner shared"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  className={inputClass}
                />
              </div>
            )}

            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}

            <button
              type="button"
              disabled={!canProceedStep3 || loading}
              onClick={handleSubmit}
              className="w-full rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-6 w-full text-center text-sm font-medium text-[var(--text-muted)] hover:text-[var(--primary)]"
          >
            Back
          </button>
        </>
      )}

      {/* Step 4: You're all set! */}
      {step === 4 && (
        <>
          <div className="text-center">
            <div className="mb-4 text-5xl">
              {status === "engaged" ? "\u{1F389}" : "\u{1F3E0}"}
            </div>
            <h1 className="mb-1 text-2xl font-bold">You&apos;re all set!</h1>
            <p className="mb-8 text-sm text-[var(--text-muted)]">
              {status === "engaged"
                ? "Your countdown begins! Share this invite code with your fiance(e):"
                : "Welcome! Share this invite code with your spouse:"}
            </p>

            {resultInviteCode && (
              <div className="mx-auto mb-6 max-w-xs">
                <div className="rounded-xl border-2 border-dashed border-[var(--primary)] bg-indigo-50/50 px-6 py-4">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    Invite Code
                  </p>
                  <p className="select-all text-2xl font-bold tracking-widest text-[var(--primary)]">
                    {resultInviteCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard.writeText(resultInviteCode)
                  }
                  className="mt-3 text-sm font-medium text-[var(--primary)] hover:underline"
                >
                  Copy to clipboard
                </button>
              </div>
            )}

            {status === "engaged" && weddingDate && (
              <div className="mb-6 rounded-lg border border-indigo-100 bg-indigo-50/50 p-4">
                <p className="text-sm text-[var(--text-muted)]">
                  Wedding date:{" "}
                  <span className="font-semibold text-[var(--text)]">
                    {new Date(weddingDate).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  On this date, your finances will merge into a shared
                  dashboard.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="w-full rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
            >
              Go to Dashboard
            </button>
          </div>
        </>
      )}

      {step < 4 && (
        <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-[var(--primary)] hover:underline"
          >
            Log in
          </Link>
        </p>
      )}
    </>
  );
}
