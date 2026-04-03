"use client";

import { useState } from "react";

const CATEGORIES = [
  "Housing", "Groceries", "Transport", "Entertainment",
  "Dining", "Shopping", "Health", "Utilities", "Bills",
  "Food", "Education", "Travel", "Income", "Transfer", "Other",
];

interface MockTransaction {
  id: string;
  merchantName: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  spenderTag: string;
}

const mockTransactionsByCategory: Record<string, MockTransaction[]> = {
  Housing: [
    { id: "h1", merchantName: "Greenwood Apts", description: "Monthly rent", amount: 1800, date: "2026-03-01", category: "Housing", spenderTag: "shared" },
    { id: "h2", merchantName: "Home Depot", description: "Smoke detector batteries", amount: 28, date: "2026-03-12", category: "Housing", spenderTag: "shared" },
    { id: "h3", merchantName: "Roto-Rooter", description: "Drain cleaning", amount: 272, date: "2026-03-18", category: "Housing", spenderTag: "shared" },
  ],
  Groceries: [
    { id: "g1", merchantName: "Costco", description: "Weekly bulk groceries", amount: 187, date: "2026-03-02", category: "Groceries", spenderTag: "shared" },
    { id: "g2", merchantName: "Trader Joe's", description: "Snacks & produce", amount: 64, date: "2026-03-08", category: "Groceries", spenderTag: "hers" },
    { id: "g3", merchantName: "Costco", description: "Meat & household items", amount: 210, date: "2026-03-15", category: "Groceries", spenderTag: "shared" },
    { id: "g4", merchantName: "Aldi", description: "Quick grocery run", amount: 42, date: "2026-03-20", category: "Groceries", spenderTag: "his" },
    { id: "g5", merchantName: "Amazon Fresh", description: "Delivery order", amount: 177, date: "2026-03-25", category: "Groceries", spenderTag: "shared" },
  ],
  Transport: [
    { id: "t1", merchantName: "Shell", description: "Gas fill-up", amount: 58, date: "2026-03-03", category: "Transport", spenderTag: "his" },
    { id: "t2", merchantName: "Uber", description: "Ride to airport", amount: 42, date: "2026-03-10", category: "Transport", spenderTag: "shared" },
    { id: "t3", merchantName: "Shell", description: "Gas fill-up", amount: 62, date: "2026-03-17", category: "Transport", spenderTag: "his" },
    { id: "t4", merchantName: "Jiffy Lube", description: "Oil change", amount: 89, date: "2026-03-22", category: "Transport", spenderTag: "shared" },
    { id: "t5", merchantName: "Shell", description: "Gas fill-up", amount: 69, date: "2026-03-26", category: "Transport", spenderTag: "hers" },
  ],
  Entertainment: [
    { id: "e1", merchantName: "Netflix", description: "Monthly subscription", amount: 15.49, date: "2026-03-01", category: "Entertainment", spenderTag: "shared" },
    { id: "e2", merchantName: "AMC Theatres", description: "Movie night", amount: 34, date: "2026-03-08", category: "Entertainment", spenderTag: "shared" },
    { id: "e3", merchantName: "Spotify", description: "Family plan", amount: 16.99, date: "2026-03-01", category: "Entertainment", spenderTag: "shared" },
    { id: "e4", merchantName: "TopGolf", description: "Date night", amount: 85, date: "2026-03-15", category: "Entertainment", spenderTag: "shared" },
    { id: "e5", merchantName: "Apple TV+", description: "Monthly subscription", amount: 9.99, date: "2026-03-01", category: "Entertainment", spenderTag: "shared" },
  ],
  Dining: [
    { id: "d1", merchantName: "Chick-fil-A", description: "Lunch", amount: 14.50, date: "2026-03-05", category: "Dining", spenderTag: "his" },
    { id: "d2", merchantName: "Olive Garden", description: "Anniversary dinner", amount: 87, date: "2026-03-14", category: "Dining", spenderTag: "shared" },
    { id: "d3", merchantName: "Starbucks", description: "Coffee run", amount: 12.40, date: "2026-03-18", category: "Dining", spenderTag: "hers" },
    { id: "d4", merchantName: "Uber Eats", description: "Takeout Friday", amount: 46, date: "2026-03-21", category: "Dining", spenderTag: "shared" },
    { id: "d5", merchantName: "Panera Bread", description: "Work lunch", amount: 18, date: "2026-03-24", category: "Dining", spenderTag: "his" },
  ],
  Shopping: [
    { id: "s1", merchantName: "Amazon", description: "Kitchen gadget", amount: 45, date: "2026-03-04", category: "Shopping", spenderTag: "shared" },
    { id: "s2", merchantName: "Target", description: "Household supplies", amount: 78, date: "2026-03-11", category: "Shopping", spenderTag: "shared" },
    { id: "s3", merchantName: "Amazon", description: "Birthday gift for mom", amount: 62, date: "2026-03-16", category: "Shopping", spenderTag: "hers" },
    { id: "s4", merchantName: "Costco", description: "Paper towels & detergent", amount: 89, date: "2026-03-19", category: "Shopping", spenderTag: "shared" },
    { id: "s5", merchantName: "TJ Maxx", description: "New throw pillows", amount: 34, date: "2026-03-23", category: "Shopping", spenderTag: "hers" },
  ],
  Health: [
    { id: "hl1", merchantName: "CVS Pharmacy", description: "Prescriptions", amount: 32, date: "2026-03-06", category: "Health", spenderTag: "hers" },
  ],
  Utilities: [
    { id: "u1", merchantName: "Duke Energy", description: "Electric bill", amount: 95, date: "2026-03-05", category: "Utilities", spenderTag: "shared" },
    { id: "u2", merchantName: "AT&T", description: "Internet", amount: 50, date: "2026-03-05", category: "Utilities", spenderTag: "shared" },
  ],
};

const mockCategories = [
  { id: 1, category: "Housing", thisMonth: 2100, average: 2150, icon: "🏠" },
  { id: 2, category: "Groceries", thisMonth: 680, average: 580, icon: "🛒" },
  { id: 3, category: "Transport", thisMonth: 320, average: 390, icon: "🚗" },
  { id: 4, category: "Entertainment", thisMonth: 180, average: 210, icon: "🎬" },
  { id: 5, category: "Dining", thisMonth: 210, average: 310, icon: "🍽️" },
  { id: 6, category: "Shopping", thisMonth: 340, average: 260, icon: "🛍️" },
  { id: 7, category: "Health", thisMonth: 32, average: 95, icon: "💊" },
  { id: 8, category: "Utilities", thisMonth: 145, average: 160, icon: "⚡" },
];

const lastMonthTotal = 4350;

function getStatus(thisMonth: number, average: number) {
  const pctDiff = average > 0 ? ((thisMonth - average) / average) * 100 : 0;
  if (pctDiff <= 10)
    return { color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", label: "On track", barColor: "from-emerald-400 to-emerald-500" };
  if (pctDiff <= 30)
    return { color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", label: "A bit above usual", barColor: "from-amber-400 to-amber-500" };
  return { color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-200", label: "Worth a look", barColor: "from-rose-400 to-rose-500" };
}

function getCategoryMessage(category: string, pctDiff: number) {
  if (pctDiff <= 10) return `Right in line with your usual — nice and steady.`;
  if (pctDiff <= 30) return `A bit above your usual. Was this intentional?`;
  return `Noticeably higher than average. Might be worth a quick chat.`;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function SpenderBadge({ tag }: { tag: string }) {
  const config: Record<string, { label: string; cls: string }> = {
    his: { label: "His", cls: "bg-blue-50 text-blue-600" },
    hers: { label: "Hers", cls: "bg-pink-50 text-pink-600" },
    shared: { label: "Shared", cls: "bg-purple-50 text-purple-600" },
  };
  const c = config[tag] || config.shared;
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.cls}`}>
      {c.label}
    </span>
  );
}

export default function BudgetsPage() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [transactions, setTransactions] = useState(mockTransactionsByCategory);
  const [recategorizing, setRecategorizing] = useState<string | null>(null);
  const [ruleCreated, setRuleCreated] = useState<string | null>(null);

  const totalThisMonth = mockCategories.reduce((s, b) => s + b.thisMonth, 0);
  const totalAverage = mockCategories.reduce((s, b) => s + b.average, 0);

  const monthChange = lastMonthTotal > 0 ? ((totalThisMonth - lastMonthTotal) / lastMonthTotal) * 100 : 0;
  const monthChangeAbs = Math.abs(monthChange).toFixed(1);

  const overallPctDiff = totalAverage > 0 ? ((totalThisMonth - totalAverage) / totalAverage) * 100 : 0;
  let overallStatus: { emoji: string; label: string; color: string; message: string };
  if (overallPctDiff <= 10) {
    overallStatus = { emoji: "🟢", label: "On track", color: "text-emerald-600", message: "Your spending patterns look healthy this month. Keep it up!" };
  } else if (overallPctDiff <= 30) {
    overallStatus = { emoji: "🟡", label: "Slightly above", color: "text-amber-600", message: "A bit above your usual, but nothing alarming. Just keep an eye out." };
  } else {
    overallStatus = { emoji: "🔴", label: "Heads up", color: "text-rose-600", message: "Spending is notably higher than usual. A Money Date might help you talk it through." };
  }

  function handleRecategorize(txId: string, oldCategory: string, newCategory: string) {
    const oldTxs = transactions[oldCategory] || [];
    const tx = oldTxs.find((t) => t.id === txId);
    if (!tx) return;

    const updated = { ...tx, category: newCategory };
    const newTxs = { ...transactions };
    newTxs[oldCategory] = oldTxs.filter((t) => t.id !== txId);
    newTxs[newCategory] = [...(newTxs[newCategory] || []), updated];

    setTransactions(newTxs);
    setRecategorizing(null);
    setRuleCreated(txId);
    setTimeout(() => setRuleCreated(null), 3000);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Spending Insights</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          How your spending compares to your usual patterns. Click any category to see details.
        </p>
      </div>

      {/* Overview Card */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="p-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                Total Spent
              </p>
              <p className="mt-1.5 text-3xl font-bold">${totalThisMonth.toLocaleString()}</p>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs">
                <span className={monthChange <= 0 ? "text-emerald-600 font-medium" : "text-amber-600 font-medium"}>
                  {monthChange <= 0 ? "↓" : "↑"} {monthChangeAbs}%
                </span>
                <span className="text-[var(--text-muted)]">vs last month</span>
              </div>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                Your Average
              </p>
              <p className="mt-1.5 text-3xl font-bold">${totalAverage.toLocaleString()}</p>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">3-month average</p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                Overall
              </p>
              <p className={`mt-1.5 text-2xl font-bold ${overallStatus.color}`}>
                {overallStatus.emoji} {overallStatus.label}
              </p>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">{overallStatus.message}</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insight */}
      <div className="flex items-start gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50/80 to-purple-50/80 p-5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600">
          <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold text-indigo-900">AI Insight</p>
          <p className="mt-1 text-sm leading-relaxed text-indigo-800/80">
            Looking good this month! Your grocery spending is up a bit but dining is
            down — looks like you&apos;re cooking more at home together. Nice trade-off!
          </p>
        </div>
      </div>

      {/* Rule created toast */}
      {ruleCreated && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm text-emerald-800">
          ✓ Category updated and rule saved — the AI will remember this next time.
        </div>
      )}

      {/* Category Cards */}
      <div className="space-y-3">
        {mockCategories.map((b) => {
          const pctDiff = b.average > 0 ? ((b.thisMonth - b.average) / b.average) * 100 : 0;
          const status = getStatus(b.thisMonth, b.average);
          const message = getCategoryMessage(b.category, pctDiff);
          const isExpanded = expandedCategory === b.category;
          const categoryTxs = transactions[b.category] || [];

          return (
            <div
              key={b.id}
              className={`overflow-hidden rounded-2xl bg-white shadow-sm transition ${
                isExpanded ? "shadow-md ring-1 ring-indigo-100" : ""
              }`}
            >
              {/* Card header */}
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : b.category)}
                className="flex w-full items-center justify-between p-5 text-left hover:bg-gray-50/50"
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-xl">{b.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text)]">{b.category}</h3>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{message}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-bold text-[var(--text)]">${b.thisMonth.toLocaleString()}</p>
                    <p className="text-[11px] text-[var(--text-muted)]">${b.average.toLocaleString()} avg</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${status.bg} ${status.color}`}>
                    {pctDiff > 0 ? "+" : ""}{pctDiff.toFixed(0)}%
                  </span>
                  <svg
                    className={`h-4 w-4 text-gray-300 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Progress bar */}
              <div className="px-5 pb-4 -mt-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${status.barColor}`}
                    style={{
                      width: `${Math.min((b.thisMonth / Math.max(b.average * 1.4, b.thisMonth)) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Expanded transaction list */}
              {isExpanded && (
                <div className="border-t border-gray-50 px-5 py-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {categoryTxs.length} transaction{categoryTxs.length !== 1 ? "s" : ""} this month
                    </h4>
                  </div>

                  {categoryTxs.length === 0 ? (
                    <p className="py-6 text-center text-sm text-gray-400">
                      No transactions in this category.
                    </p>
                  ) : (
                    <div className="space-y-1">
                      {categoryTxs.map((tx) => (
                        <div
                          key={tx.id}
                          className="group flex items-center justify-between rounded-xl px-4 py-3 hover:bg-gray-50"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-medium text-[var(--text)] truncate">
                                  {tx.merchantName}
                                </p>
                                <SpenderBadge tag={tx.spenderTag} />
                              </div>
                              <p className="text-xs text-[var(--text-muted)] truncate">
                                {tx.description} · {formatDate(tx.date)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-sm font-semibold text-[var(--text)]">
                              -${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>

                            {recategorizing === tx.id ? (
                              <select
                                autoFocus
                                className="rounded-xl border border-indigo-200 bg-white px-2 py-1 text-xs text-[var(--text)] shadow-lg outline-none focus:ring-2 focus:ring-indigo-200"
                                defaultValue=""
                                onChange={(e) => {
                                  if (e.target.value) {
                                    handleRecategorize(tx.id, b.category, e.target.value);
                                  }
                                }}
                                onBlur={() => setRecategorizing(null)}
                              >
                                <option value="" disabled>Move to...</option>
                                {CATEGORIES.filter((c) => c !== b.category).map((c) => (
                                  <option key={c} value={c}>{c}</option>
                                ))}
                              </select>
                            ) : (
                              <button
                                onClick={() => setRecategorizing(tx.id)}
                                className="rounded-lg border border-transparent px-2 py-1 text-xs font-medium text-gray-300 opacity-0 transition group-hover:border-gray-200 group-hover:text-[var(--text-muted)] group-hover:opacity-100"
                                title="Recategorize"
                              >
                                Move
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
