"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Mock Data ──────────────────────────────────────────────────

const income = 8500;
const spending = 4030;
const lastMonthSpending = 4350;
const savingsRate = Math.round(((income - spending) / income) * 100);
const monthProgress = 93; // day 29 of 31

const spendingChange = Math.round(((spending - lastMonthSpending) / lastMonthSpending) * 100);

// ─── Guidance Messages ──────────────────────────────────────────

function getGuidanceLevel(savingsRate: number) {
  if (savingsRate >= 30) return { level: "thriving", color: "emerald", emoji: "🌟", message: "You two are thriving! Saving over 30% is incredible." };
  if (savingsRate >= 20) return { level: "great", color: "emerald", emoji: "💪", message: "Looking great! You're saving well and spending wisely." };
  if (savingsRate >= 10) return { level: "good", color: "amber", emoji: "👍", message: "Solid month! A few small tweaks could boost your savings even more." };
  return { level: "check-in", color: "rose", emoji: "💬", message: "This month's a bit tight. A quick money date could help you realign." };
}

const guidance = getGuidanceLevel(savingsRate);

// ─── Nudges (AI-generated gentle guidance) ──────────────────────

const nudges = [
  {
    id: 1,
    type: "celebrate" as const,
    title: "Dining is down 32%",
    message: "Looks like you're cooking more at home together. That's saving you about $100 this month!",
    icon: "🎉",
  },
  {
    id: 2,
    type: "gentle" as const,
    title: "Groceries are a bit above usual",
    message: "Up 17% from your average — could be the bulk Costco run. Intentional?",
    icon: "🛒",
  },
  {
    id: 3,
    type: "tip" as const,
    title: "Hawaii fund hit 64%!",
    message: "At this pace, you'll reach your goal 2 weeks early. Keep going!",
    icon: "🌴",
  },
  {
    id: 4,
    type: "info" as const,
    title: "Electric bill due Thursday",
    message: "Estimated $95 based on last month. Autopay is set up — just a heads up.",
    icon: "⚡",
  },
];

// ─── Goals ──────────────────────────────────────────────────────

const goals = [
  { name: "Hawaii Vacation", target: 5000, saved: 3200, icon: "🌴", color: "from-cyan-400 to-blue-500" },
  { name: "Emergency Fund", target: 15000, saved: 9750, icon: "🛡️", color: "from-emerald-400 to-teal-500" },
  { name: "New Car", target: 30000, saved: 8400, icon: "🚗", color: "from-violet-400 to-purple-500" },
];

// ─── Recent Activity ────────────────────────────────────────────

const recentActivity = [
  { merchant: "Whole Foods Market", amount: -142.37, category: "Groceries", spender: "Jane", time: "Yesterday" },
  { merchant: "Netflix", amount: -15.99, category: "Entertainment", spender: "Shared", time: "2 days ago" },
  { merchant: "Shell Gas Station", amount: -58.40, category: "Transport", spender: "John", time: "3 days ago" },
  { merchant: "Acme Corp", amount: 3250.00, category: "Income", spender: "Jane", time: "5 days ago" },
  { merchant: "Amazon", amount: -67.99, category: "Shopping", spender: "John", time: "6 days ago" },
];

// ─── Category Summary ───────────────────────────────────────────

const categories = [
  { name: "Housing", amount: 2100, avg: 2150, icon: "🏠" },
  { name: "Groceries", amount: 680, avg: 580, icon: "🛒" },
  { name: "Transport", amount: 320, avg: 390, icon: "🚗" },
  { name: "Shopping", amount: 340, avg: 260, icon: "🛍️" },
  { name: "Entertainment", amount: 180, avg: 210, icon: "🎬" },
  { name: "Dining", amount: 210, avg: 310, icon: "🍽️" },
];

function getCategoryStatus(amount: number, avg: number) {
  const pct = avg > 0 ? ((amount - avg) / avg) * 100 : 0;
  if (pct <= 5) return { label: "On track", color: "text-emerald-600 bg-emerald-50" };
  if (pct <= 25) return { label: "A bit above", color: "text-amber-600 bg-amber-50" };
  return { label: "Worth a look", color: "text-rose-600 bg-rose-50" };
}

// ─── Spender Badge ──────────────────────────────────────────────

function SpenderDot({ name }: { name: string }) {
  const color = name === "Jane" ? "bg-pink-400" : name === "John" ? "bg-blue-400" : "bg-purple-400";
  return (
    <span className="flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
      <span className={`h-1.5 w-1.5 rounded-full ${color}`} />
      {name}
    </span>
  );
}

// ─── Page ───────────────────────────────────────────────────────

export default function DashboardPage() {
  const [dismissedNudges, setDismissedNudges] = useState<number[]>([]);
  const visibleNudges = nudges.filter((n) => !dismissedNudges.includes(n.id));

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Hero Pulse Card */}
      <div className="animate-fade-in overflow-hidden rounded-3xl bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-[var(--text-muted)]">March 2026</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              Hey Jane & John {guidance.emoji}
            </h1>
            <p className="mt-2 text-base text-[var(--text-muted)] leading-relaxed max-w-md">
              {guidance.message}
            </p>
          </div>

          {/* Financial Snapshot */}
          <div className="flex gap-6">
            <div className="text-center">
              <div className="relative mx-auto h-24 w-24">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" stroke="#f3f4f6" strokeWidth="8" fill="none" />
                  <circle
                    cx="50" cy="50" r="42"
                    stroke={guidance.color === "emerald" ? "#10b981" : guidance.color === "amber" ? "#f59e0b" : "#f43f5e"}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${savingsRate * 2.64} 264`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold">{savingsRate}%</span>
                  <span className="text-[10px] text-[var(--text-muted)]">saved</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">Earned</p>
                <p className="text-lg font-bold text-emerald-600">${income.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">Spent</p>
                <p className="text-lg font-bold">${spending.toLocaleString()}</p>
                <p className={`text-[11px] font-medium ${spendingChange <= 0 ? "text-emerald-500" : "text-amber-500"}`}>
                  {spendingChange <= 0 ? "↓" : "↑"} {Math.abs(spendingChange)}% vs last month
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Month progress bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1.5">
            <span>Month progress</span>
            <span>{monthProgress}% through March</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-purple-500"
              style={{ width: `${monthProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* AI Nudges — The heart of guidance */}
      {visibleNudges.length > 0 && (
        <div className="animate-fade-in animate-fade-in-delay-1">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
              <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h2 className="text-sm font-semibold text-[var(--text)]">What we noticed</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {visibleNudges.map((nudge) => (
              <div
                key={nudge.id}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm card-hover"
              >
                <button
                  onClick={() => setDismissedNudges([...dismissedNudges, nudge.id])}
                  className="absolute right-3 top-3 rounded-lg p-1 text-gray-300 opacity-0 group-hover:opacity-100 hover:bg-gray-100 hover:text-gray-500"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-xl">{nudge.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">{nudge.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-muted)]">
                      {nudge.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Two-column: Categories + Goals */}
      <div className="grid gap-6 lg:grid-cols-5 animate-fade-in animate-fade-in-delay-2">
        {/* Spending Categories — Compact guidance view */}
        <div className="lg:col-span-3 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-semibold">Where your money went</h2>
            <Link
              href="/budgets"
              className="text-xs font-medium text-[var(--primary)] hover:text-[var(--primary-hover)]"
            >
              See details
            </Link>
          </div>
          <div className="space-y-3">
            {categories.map((cat) => {
              const status = getCategoryStatus(cat.amount, cat.avg);
              const pct = cat.avg > 0 ? Math.round(((cat.amount - cat.avg) / cat.avg) * 100) : 0;
              const barWidth = Math.min((cat.amount / 2200) * 100, 100); // relative to largest (Housing)
              return (
                <Link
                  key={cat.name}
                  href="/budgets"
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-gray-50"
                >
                  <span className="text-lg w-7 text-center">{cat.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--primary)]">
                        {cat.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${status.color}`}>
                          {pct > 0 ? "+" : ""}{pct}%
                        </span>
                        <span className="text-sm font-semibold text-[var(--text)]">
                          ${cat.amount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-indigo-500"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Goals */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Goals</h2>
            <Link
              href="/goals"
              className="text-xs font-medium text-[var(--primary)] hover:text-[var(--primary-hover)]"
            >
              Manage
            </Link>
          </div>
          {goals.map((goal) => {
            const pct = Math.round((goal.saved / goal.target) * 100);
            return (
              <Link
                key={goal.name}
                href="/goals"
                className="group block rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm card-hover"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{goal.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--text)] group-hover:text-[var(--primary)]">
                      {goal.name}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      ${goal.saved.toLocaleString()} of ${goal.target.toLocaleString()}
                    </p>
                  </div>
                  <span className="text-lg font-bold gradient-text">{pct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${goal.color}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="animate-fade-in animate-fade-in-delay-3 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold">Recent activity</h2>
          <Link
            href="/transactions"
            className="text-xs font-medium text-[var(--primary)] hover:text-[var(--primary-hover)]"
          >
            View all
          </Link>
        </div>
        <div className="space-y-1">
          {recentActivity.map((tx, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-xl px-3 py-3 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  tx.amount >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-gray-50 text-gray-500"
                } text-sm font-bold`}>
                  {tx.amount >= 0 ? "+" : tx.merchant.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text)] truncate">{tx.merchant}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-[var(--text-muted)]">{tx.time}</span>
                    <span className="text-gray-300">·</span>
                    <SpenderDot name={tx.spender} />
                  </div>
                </div>
              </div>
              <span className={`text-sm font-semibold ${
                tx.amount >= 0 ? "text-emerald-600" : "text-[var(--text)]"
              }`}>
                {tx.amount >= 0 ? "+" : "-"}${Math.abs(tx.amount).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="animate-fade-in animate-fade-in-delay-4 grid gap-3 sm:grid-cols-3">
        <Link
          href="/money-date"
          className="group flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm card-hover"
        >
          <span className="text-2xl">💑</span>
          <div>
            <p className="text-sm font-semibold group-hover:text-[var(--primary)]">Start a Money Date</p>
            <p className="text-xs text-[var(--text-muted)]">10 min check-in together</p>
          </div>
        </Link>
        <Link
          href="/health-score"
          className="group flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm card-hover"
        >
          <span className="text-2xl">📊</span>
          <div>
            <p className="text-sm font-semibold group-hover:text-[var(--primary)]">Health Score</p>
            <p className="text-xs text-[var(--text-muted)]">See your full picture</p>
          </div>
        </Link>
        <Link
          href="/budgets"
          className="group flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm card-hover"
        >
          <span className="text-2xl">💡</span>
          <div>
            <p className="text-sm font-semibold group-hover:text-[var(--primary)]">Spending Insights</p>
            <p className="text-xs text-[var(--text-muted)]">Are we on track?</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
