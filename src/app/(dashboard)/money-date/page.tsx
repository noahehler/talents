"use client";

import { useState } from "react";

const MOODS = [
  { emoji: "\u{1F60A}", label: "Great" },
  { emoji: "\u{1F642}", label: "Good" },
  { emoji: "\u{1F610}", label: "Okay" },
  { emoji: "\u{1F61F}", label: "Stressed" },
  { emoji: "\u{1F630}", label: "Worried" },
] as const;

type Mood = (typeof MOODS)[number]["label"] | null;

// Mock data for the weekly review
const weeklyReview = {
  incomeThisWeek: 2850.0,
  spendingThisWeek: 1423.67,
  netChange: 1426.33,
  topCategories: [
    { name: "Groceries", amount: 487.32, emoji: "\u{1F6D2}" },
    { name: "Dining Out", amount: 312.5, emoji: "\u{1F355}" },
    { name: "Gas & Auto", amount: 178.45, emoji: "\u26FD" },
  ],
  alerts: [
    "Dining spending was 40% higher than your weekly average",
    "Electric bill due in 3 days",
  ],
};

const talkingPoints = [
  "Your dining spending was higher than usual \u2014 was that intentional, or should we set a tighter limit?",
  "Great job \u2014 you saved 22% of your income this week!",
  "Your vacation fund is 60% funded! At this pace you\u2019ll hit your goal by August.",
  "The electric bill is coming up \u2014 do you want to move extra to utilities this week?",
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function MoneyDatePage() {
  const [step, setStep] = useState(1);
  const [partner1Mood, setPartner1Mood] = useState<Mood>(null);
  const [partner2Mood, setPartner2Mood] = useState<Mood>(null);
  const [discussed, setDiscussed] = useState<boolean[]>(
    new Array(talkingPoints.length).fill(false)
  );
  const [decisions, setDecisions] = useState("");
  const [streakCount] = useState(4);

  const canAdvanceStep1 = partner1Mood !== null && partner2Mood !== null;
  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  function toggleDiscussed(index: number) {
    setDiscussed((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-amber-50">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1.5 bg-indigo-100">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-amber-400 transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto max-w-2xl px-6 py-12">
        {/* Step indicator */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div
              key={i}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                i + 1 === step
                  ? "scale-125 bg-indigo-500"
                  : i + 1 < step
                    ? "bg-indigo-300"
                    : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        {/* ── Step 1: Mood Check-In ── */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-10 text-center">
              <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">
                Welcome to your Money Date
              </h1>
              <p className="mx-auto max-w-md text-lg text-gray-500">
                Take 10 minutes together to check in on your finances as a team.
                No judgment, just partnership.
              </p>
            </div>

            <div className="mb-12 space-y-8">
              {/* Partner 1 */}
              <div className="rounded-2xl border border-indigo-100 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
                <h2 className="mb-4 text-center text-lg font-semibold text-gray-700">
                  Partner 1 &mdash; How are you feeling about money right now?
                </h2>
                <div className="flex flex-wrap justify-center gap-3">
                  {MOODS.map((mood) => (
                    <button
                      key={mood.label}
                      onClick={() => setPartner1Mood(mood.label)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200 ${
                        partner1Mood === mood.label
                          ? "scale-105 bg-indigo-100 text-indigo-700 ring-2 ring-indigo-400"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <span className="text-2xl">{mood.emoji}</span>
                      {mood.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Partner 2 */}
              <div className="rounded-2xl border border-amber-100 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
                <h2 className="mb-4 text-center text-lg font-semibold text-gray-700">
                  Partner 2 &mdash; How are you feeling about money right now?
                </h2>
                <div className="flex flex-wrap justify-center gap-3">
                  {MOODS.map((mood) => (
                    <button
                      key={mood.label}
                      onClick={() => setPartner2Mood(mood.label)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200 ${
                        partner2Mood === mood.label
                          ? "scale-105 bg-amber-100 text-amber-700 ring-2 ring-amber-400"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <span className="text-2xl">{mood.emoji}</span>
                      {mood.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                disabled={!canAdvanceStep1}
                onClick={() => setStep(2)}
                className="rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 px-10 py-3.5 text-lg font-semibold text-white shadow-lg shadow-indigo-200 transition-all duration-200 hover:shadow-xl disabled:opacity-40 disabled:shadow-none"
              >
                Let&apos;s look at the numbers
              </button>
            </div>
          </div>
        )}

        {/* ── Step 2: Week in Review ── */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">
                Here&apos;s your week in review
              </h1>
              <p className="text-gray-500">
                A quick look at where things stand.
              </p>
            </div>

            {/* Summary cards */}
            <div className="mb-8 grid grid-cols-3 gap-4">
              <div className="rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-5 text-center shadow-sm">
                <p className="mb-1 text-sm font-medium text-green-600">
                  Income
                </p>
                <p className="text-2xl font-bold text-green-700">
                  {formatCurrency(weeklyReview.incomeThisWeek)}
                </p>
              </div>
              <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 to-white p-5 text-center shadow-sm">
                <p className="mb-1 text-sm font-medium text-red-500">
                  Spending
                </p>
                <p className="text-2xl font-bold text-red-600">
                  {formatCurrency(weeklyReview.spendingThisWeek)}
                </p>
              </div>
              <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5 text-center shadow-sm">
                <p className="mb-1 text-sm font-medium text-indigo-500">
                  Net Change
                </p>
                <p className="text-2xl font-bold text-indigo-700">
                  +{formatCurrency(weeklyReview.netChange)}
                </p>
              </div>
            </div>

            {/* Top categories */}
            <div className="mb-8 rounded-2xl border border-gray-100 bg-white/80 p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-400">
                Top Spending Categories
              </h3>
              <div className="space-y-3">
                {weeklyReview.topCategories.map((cat) => (
                  <div
                    key={cat.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{cat.emoji}</span>
                      <span className="font-medium text-gray-700">
                        {cat.name}
                      </span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(cat.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            {weeklyReview.alerts.length > 0 && (
              <div className="mb-8 rounded-2xl border border-amber-100 bg-amber-50/60 p-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-600">
                  Heads Up
                </h3>
                <ul className="space-y-2">
                  {weeklyReview.alerts.map((alert, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-amber-800"
                    >
                      <span className="mt-0.5">&#x26A0;&#xFE0F;</span>
                      {alert}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="rounded-full px-8 py-3 text-sm font-medium text-gray-500 transition hover:bg-gray-100"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 px-10 py-3.5 text-lg font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:shadow-xl"
              >
                Let&apos;s talk about it
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Talking Points ── */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">
                Let&apos;s talk about it
              </h1>
              <p className="text-gray-500">
                Go through these together. Check off each one as you discuss it.
              </p>
            </div>

            <div className="mb-10 space-y-4">
              {talkingPoints.map((point, i) => (
                <button
                  key={i}
                  onClick={() => toggleDiscussed(i)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 ${
                    discussed[i]
                      ? "border-green-200 bg-green-50/60"
                      : "border-gray-100 bg-white/80 hover:border-indigo-200 hover:bg-indigo-50/30"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      discussed[i]
                        ? "border-green-500 bg-green-500 text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {discussed[i] && (
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                  <span
                    className={`text-base leading-relaxed ${
                      discussed[i] ? "text-green-800" : "text-gray-700"
                    }`}
                  >
                    {point}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="rounded-full px-8 py-3 text-sm font-medium text-gray-500 transition hover:bg-gray-100"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 px-10 py-3.5 text-lg font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:shadow-xl"
              >
                Any decisions?
              </button>
            </div>
          </div>
        )}

        {/* ── Step 4: Decisions ── */}
        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">
                Any decisions?
              </h1>
              <p className="text-gray-500">
                Write down anything you agreed on. Even small wins count.
              </p>
            </div>

            <div className="mb-6">
              <textarea
                value={decisions}
                onChange={(e) => setDecisions(e.target.value)}
                rows={5}
                placeholder="What did you decide together? e.g. &quot;We'll pack lunches 3 days next week to save on dining...&quot;"
                className="w-full rounded-2xl border border-gray-200 bg-white/80 px-5 py-4 text-base text-gray-700 placeholder-gray-400 shadow-sm transition focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            <div className="mb-10">
              <p className="mb-3 text-sm font-medium text-gray-500">
                Quick actions
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "Adjust a budget", icon: "\u{1F4CA}" },
                  { label: "Add to a goal", icon: "\u{1F3AF}" },
                  { label: "No changes needed", icon: "\u2705" },
                ].map((action) => (
                  <button
                    key={action.label}
                    onClick={() =>
                      setDecisions((prev) =>
                        prev
                          ? `${prev}\n${action.label}`
                          : action.label
                      )
                    }
                    className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <span>{action.icon}</span>
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setStep(3)}
                className="rounded-full px-8 py-3 text-sm font-medium text-gray-500 transition hover:bg-gray-100"
              >
                Back
              </button>
              <button
                onClick={() => setStep(5)}
                className="rounded-full bg-gradient-to-r from-indigo-500 to-amber-500 px-10 py-3.5 text-lg font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:shadow-xl"
              >
                Finish Money Date
              </button>
            </div>
          </div>
        )}

        {/* ── Step 5: Completion ── */}
        {step === 5 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="py-12 text-center">
              <div className="mb-6 text-6xl">{"\u{1F389}"}</div>
              <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">
                Nice work, team!
              </h1>
              <p className="mx-auto mb-8 max-w-md text-lg text-gray-500">
                You just invested 10 minutes in your marriage and your
                future. That&apos;s a big deal.
              </p>

              {/* Streak */}
              <div className="mx-auto mb-8 inline-flex items-center gap-3 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-8 py-4 shadow-sm">
                <span className="text-3xl">{"\u{1F525}"}</span>
                <div className="text-left">
                  <p className="text-2xl font-bold text-amber-700">
                    {streakCount} Money Dates in a row!
                  </p>
                  <p className="text-sm text-amber-600">
                    Keep the streak going &mdash; consistency builds trust.
                  </p>
                </div>
              </div>

              <div className="mb-8 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
                <p className="text-base italic text-indigo-700">
                  &ldquo;For where your treasure is, there your heart will be
                  also.&rdquo;
                </p>
                <p className="mt-1 text-sm text-indigo-400">
                  Matthew 6:21
                </p>
              </div>

              <button
                onClick={() => {
                  setStep(1);
                  setPartner1Mood(null);
                  setPartner2Mood(null);
                  setDiscussed(new Array(talkingPoints.length).fill(false));
                  setDecisions("");
                }}
                className="rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 px-10 py-3.5 text-lg font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:shadow-xl"
              >
                See you next week
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
