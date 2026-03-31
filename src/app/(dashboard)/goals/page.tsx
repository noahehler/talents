"use client";

import { useState, useEffect } from "react";

const mockGoals = [
  {
    id: 1,
    name: "Hawaii Vacation",
    icon: "\u{1F334}",
    target: 5000,
    saved: 3200,
    deadline: "2026-08-01",
    color: "bg-indigo-500",
    isNew: false,
  },
  {
    id: 2,
    name: "Emergency Fund",
    icon: "\u{1F6E1}\uFE0F",
    target: 15000,
    saved: 9750,
    deadline: "2026-12-01",
    color: "bg-emerald-500",
    isNew: false,
  },
  {
    id: 3,
    name: "New Car",
    icon: "\u{1F697}",
    target: 30000,
    saved: 8400,
    deadline: "2027-06-01",
    color: "bg-blue-500",
    isNew: false,
  },
];

function getMilestoneBadge(pct: number): string {
  if (pct >= 100) return "\u{1F3C6}";
  if (pct >= 75) return "\u{1F947}";
  if (pct >= 50) return "\u{1F948}";
  if (pct >= 25) return "\u{1F949}";
  return "";
}

function getEncouragingMessage(pct: number): string {
  if (pct >= 100)
    return "You did it! What an incredible accomplishment together! \u{1F389}";
  if (pct >= 76)
    return "Almost there! The finish line is in sight!";
  if (pct >= 51)
    return "More than halfway there \u2014 amazing teamwork!";
  if (pct >= 26)
    return "You're building momentum! Keep going, team!";
  return "Every journey starts with a single step. You've got this!";
}

function getDaysLeft(deadline: string): number {
  const now = new Date();
  const end = new Date(deadline);
  const diff = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function getLatestMilestone(
  goals: typeof mockGoals
): { name: string; milestone: number } | null {
  // Find the most recent milestone hit (simulated: pick the highest milestone reached)
  for (const goal of goals) {
    const pct = Math.round((goal.saved / goal.target) * 100);
    if (pct >= 100) return { name: goal.name, milestone: 100 };
    if (pct >= 75) return { name: goal.name, milestone: 75 };
    if (pct >= 50) return { name: goal.name, milestone: 50 };
    if (pct >= 25) return { name: goal.name, milestone: 25 };
  }
  return null;
}

export default function GoalsPage() {
  const [showForm, setShowForm] = useState(false);
  const [celebrationVisible, setCelebrationVisible] = useState(true);
  const [animatedPcts, setAnimatedPcts] = useState<Record<number, number>>({});

  // Animate progress bars on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const pcts: Record<number, number> = {};
      for (const goal of mockGoals) {
        pcts[goal.id] = Math.round((goal.saved / goal.target) * 100);
      }
      setAnimatedPcts(pcts);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const milestone = getLatestMilestone(mockGoals);
  const hasCompletedGoal = mockGoals.some(
    (g) => Math.round((g.saved / g.target) * 100) >= 100
  );

  return (
    <div className="space-y-6">
      {/* CSS for confetti animation */}
      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-100%) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        @keyframes confetti-drift {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(30px); }
        }
        .confetti-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 50;
          overflow: hidden;
        }
        .confetti-piece {
          position: absolute;
          top: -10px;
          width: 10px;
          height: 10px;
          border-radius: 2px;
          animation: confetti-fall 3s ease-in-out forwards;
        }
        .confetti-piece:nth-child(odd) {
          animation: confetti-fall 3.5s ease-in-out forwards, confetti-drift 1.5s ease-in-out infinite;
        }
        @keyframes banner-slide {
          0% { transform: translateY(-20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .celebration-banner {
          animation: banner-slide 0.5s ease-out;
        }
      `}</style>

      {/* Confetti for completed goals */}
      {hasCompletedGoal && (
        <div className="confetti-container">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: [
                  "#6366f1",
                  "#a855f7",
                  "#ec4899",
                  "#f59e0b",
                  "#10b981",
                  "#3b82f6",
                ][i % 6],
                animationDelay: `${Math.random() * 2}s`,
                width: `${6 + Math.random() * 8}px`,
                height: `${6 + Math.random() * 8}px`,
              }}
            />
          ))}
        </div>
      )}

      {/* Celebration Banner */}
      {milestone && celebrationVisible && (
        <div className="celebration-banner relative rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-4 text-center">
          <button
            onClick={() => setCelebrationVisible(false)}
            className="absolute right-3 top-3 text-amber-400 hover:text-amber-600"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <p className="text-sm font-semibold text-amber-800">
            {"\u{1F389}"} You hit {milestone.milestone}% on your {milestone.name}!
            {milestone.milestone === 100
              ? " What an incredible milestone together!"
              : " Keep up the amazing work, team!"}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Goals</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Track your savings goals together — every step matters.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
        >
          {showForm ? "Cancel" : "+ Add Goal"}
        </button>
      </div>

      {/* Add Goal Form */}
      {showForm && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-6">
          <h2 className="mb-4 text-base font-semibold">New Goal</h2>
          <form className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
                Goal Name
              </label>
              <input
                type="text"
                placeholder="e.g. Dream Kitchen"
                className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
                Target Amount
              </label>
              <input
                type="number"
                placeholder="$10,000"
                className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
                Deadline
              </label>
              <input
                type="month"
                className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-lg bg-[var(--primary)] py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
              >
                Create Goal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Goal Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mockGoals.map((goal) => {
          const pct = Math.round((goal.saved / goal.target) * 100);
          const animatedPct = animatedPcts[goal.id] ?? 0;
          const remaining = goal.target - goal.saved;
          const badge = getMilestoneBadge(pct);
          const encouragement = getEncouragingMessage(pct);
          const daysLeft = getDaysLeft(goal.deadline);

          return (
            <div
              key={goal.id}
              className={`group rounded-2xl border border-[var(--border)] bg-white p-6 transition hover:shadow-md ${
                pct >= 100 ? "ring-2 ring-amber-300 ring-offset-2" : ""
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{goal.icon}</span>
                  <div>
                    <h3 className="font-semibold">{goal.name}</h3>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-[var(--text-muted)]">
                        Due {new Date(goal.deadline).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                      </p>
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {"\u00B7"} {daysLeft} {daysLeft === 1 ? "day" : "days"} left
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {badge && <span className="text-lg">{badge}</span>}
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-[var(--primary)]">
                    {pct}%
                  </span>
                </div>
              </div>

              {/* Animated progress bar */}
              <div className="mb-3 h-3 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full ${goal.color}`}
                  style={{
                    width: `${animatedPct}%`,
                    transition: "width 1s ease-out",
                  }}
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold">
                  ${goal.saved.toLocaleString()}
                </span>
                <span className="text-[var(--text-muted)]">
                  {remaining > 0
                    ? `$${remaining.toLocaleString()} to go`
                    : "Goal reached!"}
                </span>
              </div>

              {/* Encouraging message */}
              <p className="mt-3 rounded-lg bg-indigo-50/60 px-3 py-2 text-xs leading-relaxed text-indigo-700">
                {encouragement}
              </p>

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-lg border border-[var(--border)] py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-indigo-200 hover:text-[var(--primary)]">
                  Add Funds
                </button>
                <button className="flex-1 rounded-lg border border-[var(--border)] py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-indigo-200 hover:text-[var(--primary)]">
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
