"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// --- Mock Data ---
const WEDDING_DATE = new Date("2026-08-15T14:00:00");
const PARTNER_NAME = "Jordan";
const PARTNER_JOINED = true;
const INVITE_CODE = "LOVE-2026-XK9M";

const checklistPreview = [
  { label: "Have an honest conversation about your current debts", completed: true },
  { label: "Share your credit scores with each other", completed: true },
  { label: "Discuss your money styles (saver vs spender)", completed: true },
  { label: "Decide: joint accounts, separate, or both?", completed: false },
  { label: "Create a wedding budget together", completed: false },
];

const lockedFeatures = [
  {
    title: "Shared Dashboard",
    description: "See all your accounts, spending, and goals in one unified view.",
  },
  {
    title: "Money Dates",
    description: "Guided weekly check-ins to keep your finances on track together.",
  },
  {
    title: "Fun Money Competition",
    description: "Friendly challenges to make saving and spending fun.",
  },
  {
    title: "Health Score",
    description: "A real-time score showing how strong your finances are as a couple.",
  },
  {
    title: "Couples AI Agents",
    description: "Smart assistants that watch your finances and nudge you when it matters.",
  },
];

// --- Helpers ---
function getTimeRemaining(targetDate: Date) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, total: 0 };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  return { days, hours, minutes, total: diff };
}

function formatWeddingDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

// --- Components ---
function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-5xl sm:text-6xl font-bold text-white tabular-nums">
        {value}
      </span>
      <span className="mt-1 text-sm font-medium text-rose-100 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

function WeddingCountdown() {
  const [time, setTime] = useState(getTimeRemaining(WEDDING_DATE));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining(WEDDING_DATE));
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-400 via-pink-500 to-fuchsia-500 p-8 sm:p-12 text-center shadow-xl">
      {/* Decorative rings */}
      <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full border-[3px] border-white/10" />
      <div className="absolute -bottom-12 -left-12 h-36 w-36 rounded-full border-[3px] border-white/10" />

      <p className="text-rose-100 text-lg font-medium mb-2">
        {time.total > 0
          ? `${time.days} days until you say "I do"`
          : "Your big day is here!"}
      </p>

      <div className="flex items-center justify-center gap-6 sm:gap-10 my-6">
        <CountdownUnit value={time.days} label="Days" />
        <span className="text-4xl font-light text-white/50">:</span>
        <CountdownUnit value={time.hours} label="Hours" />
        <span className="text-4xl font-light text-white/50">:</span>
        <CountdownUnit value={time.minutes} label="Minutes" />
      </div>

      <p className="text-white/80 text-base mb-6">
        {formatWeddingDate(WEDDING_DATE)}
      </p>

      <button className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/30 transition-colors border border-white/25">
        <span>We got married early!</span>
        <span aria-hidden="true">&rarr;</span>
      </button>
    </div>
  );
}

function FinancialSnapshot() {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-1">
        Your Financial Snapshot
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Right now, you each have your own private view. After your wedding,
        everything merges into one shared dashboard.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Balance</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">$12,840.50</p>
          <p className="mt-1 text-xs text-green-600">+$320 this week</p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">
            This Month&apos;s Spending
          </p>
          <p className="mt-1 text-2xl font-bold text-gray-900">$1,245.00</p>
          <p className="mt-1 text-xs text-gray-400">Budget: $2,000</p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">
            Accounts Connected
          </p>
          <p className="mt-1 text-2xl font-bold text-gray-900">3</p>
          <p className="mt-1 text-xs text-gray-400">Checking, Savings, Credit</p>
        </div>
      </div>
    </div>
  );
}

function ChecklistPreview() {
  const completed = checklistPreview.filter((s) => s.completed).length;
  const total = 15;
  const pct = Math.round((completed / total) * 100);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-xl font-bold text-gray-900">
          Pre-Marriage Checklist
        </h2>
        <Link
          href="/playbooks"
          className="text-sm font-semibold text-rose-600 hover:text-rose-700 transition-colors"
        >
          View Full Checklist &rarr;
        </Link>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-1">
          <span>
            {completed} of {total} steps complete
          </span>
          <span>{pct}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-gray-200">
          <div
            className="h-2.5 rounded-full bg-rose-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="space-y-1">
        {checklistPreview.map((step, i) => {
          const isNext = !step.completed && checklistPreview.slice(0, i).every((s) => s.completed);
          return (
            <div
              key={i}
              className={`flex items-center gap-3 rounded-lg p-3 ${
                isNext
                  ? "bg-rose-50 border border-rose-200"
                  : step.completed
                    ? "opacity-70"
                    : ""
              }`}
            >
              <div
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                  step.completed
                    ? "border-rose-500 bg-rose-500 text-white"
                    : "border-gray-300 bg-white"
                }`}
              >
                {step.completed && (
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span
                className={`text-sm ${
                  step.completed
                    ? "text-gray-400 line-through"
                    : isNext
                      ? "font-semibold text-rose-800"
                      : "text-gray-700"
                }`}
              >
                {step.label}
              </span>
              {isNext && (
                <span className="ml-auto text-xs text-rose-500 font-medium">
                  Up next
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LockedFeatures() {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-1">
        What Unlocks After the Wedding
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        These features unlock when you merge your finances after the wedding.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {lockedFeatures.map((feature) => (
          <div
            key={feature.title}
            className="relative rounded-xl border border-gray-100 bg-gray-50 p-5 shadow-sm"
          >
            {/* Lock overlay */}
            <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200/80 text-gray-400">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
            <p className="font-semibold text-gray-400">{feature.title}</p>
            <p className="mt-1 text-sm text-gray-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PartnerStatus() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(INVITE_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (PARTNER_JOINED) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-5">
        <div className="flex items-center gap-3">
          <span className="text-2xl">&#x2705;</span>
          <div>
            <p className="font-semibold text-green-800">
              {PARTNER_NAME} has joined! You&apos;re both set.
            </p>
            <p className="text-sm text-green-600 mt-0.5">
              You&apos;re both connected and ready to start your journey together.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
      <div className="flex items-start gap-3">
        <span className="text-2xl">&#x23F3;</span>
        <div className="flex-1">
          <p className="font-semibold text-amber-800">
            Waiting for your partner to join
          </p>
          <p className="text-sm text-amber-600 mt-0.5 mb-3">
            Share your invite code so they can connect with you.
          </p>
          <div className="flex items-center gap-2">
            <code className="rounded-lg bg-white px-4 py-2 text-sm font-mono font-semibold text-amber-900 border border-amber-200">
              {INVITE_CODE}
            </code>
            <button
              onClick={handleCopy}
              className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700 transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Page ---
export default function EngagedDashboard() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Your Engaged Dashboard
        </h1>
        <p className="mt-1 text-gray-500">
          Getting ready for the big day &mdash; and for your finances to become
          one.
        </p>
      </div>

      {/* Wedding Countdown */}
      <WeddingCountdown />

      {/* Partner Status */}
      <PartnerStatus />

      {/* Financial Snapshot */}
      <FinancialSnapshot />

      {/* Pre-Marriage Checklist Preview */}
      <ChecklistPreview />

      {/* Locked Features */}
      <LockedFeatures />
    </div>
  );
}
