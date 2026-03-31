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
  { id: 1, category: "Housing", thisMonth: 2100, average: 2150, limit: 2200, icon: "\u{1F3E0}" },
  { id: 2, category: "Groceries", thisMonth: 680, average: 580, limit: 600, icon: "\u{1F6D2}" },
  { id: 3, category: "Transport", thisMonth: 320, average: 390, limit: 400, icon: "\u{1F697}" },
  { id: 4, category: "Entertainment", thisMonth: 180, average: 210, limit: 200, icon: "\u{1F3AC}" },
  { id: 5, category: "Dining", thisMonth: 210, average: 310, limit: 300, icon: "\u{1F37D}\uFE0F" },
  { id: 6, category: "Shopping", thisMonth: 340, average: 260, limit: 250, icon: "\u{1F6CD}\uFE0F" },
  { id: 7, category: "Health", thisMonth: 32, average: 95, limit: 150, icon: "\u{1F48A}" },
  { id: 8, category: "Utilities", thisMonth: 145, average: 160, limit: 200, icon: "\u26A1" },
];

const lastMonthTotal = 4350;

function getStatus(thisMonth: number, average: number) {
  const pctDiff = average > 0 ? ((thisMonth - average) / average) * 100 : 0;
  if (pctDiff <= 10)
    return { color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", label: "On track", level: "green" };
  if (pctDiff <= 30)
    return { color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", label: "A bit above usual", level: "amber" };
  return { color: "text-red-600", bg: "bg-red-50", border: "border-red-200", label: "Worth a look", level: "red" };
}

function getCategoryMessage(category: string, pctDiff: number) {
  if (pctDiff <= 10) return `${category} is right in line with your usual \u2014 nice and steady.`;
  if (pctDiff <= 30) return `${category} is a bit above your usual \u2014 intentional?`;
  return `${category} is noticeably higher than your average. Might be worth a quick chat about it.`;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function SpenderBadge({ tag }: { tag: string }) {
  const config: Record<string, { label: string; cls: string }> = {
    his: { label: "His", cls: "bg-blue-100 text-blue-700" },
    hers: { label: "Hers", cls: "bg-pink-100 text-pink-700" },
    shared: { label: "Shared", cls: "bg-purple-100 text-purple-700" },
  };
  const c = config[tag] || config.shared;
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.cls}`}>
      {c.label}
    </span>
  );
}

export default function BudgetsPage() {
  const [showLimits, setShowLimits] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [transactions, setTransactions] = useState(mockTransactionsByCategory);
  const [recategorizing, setRecategorizing] = useState<string | null>(null);
  const [ruleCreated, setRuleCreated] = useState<string | null>(null);

  const totalThisMonth = mockCategories.reduce((s, b) => s + b.thisMonth, 0);
  const totalAverage = mockCategories.reduce((s, b) => s + b.average, 0);

  const monthChange = lastMonthTotal > 0 ? ((totalThisMonth - lastMonthTotal) / lastMonthTotal) * 100 : 0;
  const monthChangeAbs = Math.abs(monthChange).toFixed(1);

  const overallPctDiff = totalAverage > 0 ? ((totalThisMonth - totalAverage) / totalAverage) * 100 : 0;
  let overallVibe: { emoji: string; label: string; color: string };
  if (overallPctDiff <= 10) {
    overallVibe = { emoji: "\u{1F7E2}", label: "On track", color: "text-emerald-600" };
  } else if (overallPctDiff <= 30) {
    overallVibe = { emoji: "\u{1F7E1}", label: "A bit high", color: "text-amber-600" };
  } else {
    overallVibe = { emoji: "\u{1F534}", label: "Heads up", color: "text-red-600" };
  }

  function handleRecategorize(txId: string, oldCategory: string, newCategory: string) {
    // Move transaction from old category to new category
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

    // In production: PATCH /api/transactions with createRule: true
    // fetch("/api/transactions", { method: "PATCH", body: JSON.stringify({ transactionId: txId, category: newCategory, createRule: true }) });

    setTimeout(() => setRuleCreated(null), 3000);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Are We On Track?</h1>
        <p className="text-sm text-[var(--text-muted)]">
          See how your spending compares to your usual patterns this month. Click any category to see transactions.
        </p>
      </div>

      {/* How You're Doing This Month */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
        <h2 className="mb-4 text-base font-semibold text-[var(--text-muted)]">
          How You&apos;re Doing This Month
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--text-muted)] uppercase">
              Total Spent
            </p>
            <p className="mt-1 text-2xl font-extrabold">
              ${totalThisMonth.toLocaleString()}
            </p>
            <div className="mt-1 flex items-center gap-1 text-xs">
              <span className={monthChange <= 0 ? "text-emerald-600" : "text-amber-600"}>
                {monthChange <= 0 ? "\u2193" : "\u2191"} {monthChangeAbs}%
              </span>
              <span className="text-[var(--text-muted)]">vs last month</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--text-muted)] uppercase">
              Your Average
            </p>
            <p className="mt-1 text-2xl font-extrabold">
              ${totalAverage.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">3-month average</p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--text-muted)] uppercase">
              Status
            </p>
            <p className={`mt-1 text-2xl font-extrabold ${overallVibe.color}`}>
              {overallVibe.emoji} {overallVibe.label}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Based on your usual patterns
            </p>
          </div>
        </div>
      </div>

      {/* AI Insight Card */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 p-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 text-xl">{"\u{1F9E0}"}</span>
          <div>
            <p className="text-sm font-semibold text-indigo-900">AI Insight</p>
            <p className="mt-1 text-sm leading-relaxed text-indigo-800">
              Looking good this month! Your grocery spending is up a bit but dining is
              down — looks like you&apos;re cooking more at home together. Nice trade-off! {"\u{1F64C}"}
            </p>
          </div>
        </div>
      </div>

      {/* Rule created toast */}
      {ruleCreated && (
        <div className="animate-in slide-in-from-top rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {"\u2705"} Category updated and rule saved — the AI will remember this next time.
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
              className={`rounded-2xl border bg-white transition ${status.border} ${
                isExpanded ? "shadow-md" : "hover:shadow-sm"
              }`}
            >
              {/* Card header — clickable */}
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : b.category)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{b.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold">{b.category}</h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      ${b.thisMonth.toLocaleString()} this month {"\u00B7"}{" "}
                      ${b.average.toLocaleString()} avg
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status.bg} ${status.color}`}
                  >
                    {pctDiff > 0 ? "+" : ""}
                    {pctDiff.toFixed(0)}%
                  </span>
                  <svg
                    className={`h-4 w-4 text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Status message */}
              <div className="px-5 -mt-2 pb-3">
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {message}
                </p>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all ${
                      status.level === "green"
                        ? "bg-emerald-400"
                        : status.level === "amber"
                          ? "bg-amber-400"
                          : "bg-red-400"
                    }`}
                    style={{
                      width: `${Math.min((b.thisMonth / Math.max(b.average * 1.5, b.thisMonth)) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Expanded transaction list */}
              {isExpanded && (
                <div className="border-t border-gray-100 px-5 py-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      {categoryTxs.length} transaction{categoryTxs.length !== 1 ? "s" : ""} this month
                    </h4>
                    <p className="text-xs text-gray-400">
                      Click a category badge to recategorize
                    </p>
                  </div>

                  {categoryTxs.length === 0 ? (
                    <p className="py-4 text-center text-sm text-gray-400">
                      No transactions in this category this month.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {categoryTxs.map((tx) => (
                        <div
                          key={tx.id}
                          className="group flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 transition hover:bg-gray-100"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-medium text-gray-800 truncate">
                                  {tx.merchantName}
                                </p>
                                <SpenderBadge tag={tx.spenderTag} />
                              </div>
                              <p className="text-xs text-gray-400 truncate">
                                {tx.description} {"\u00B7"} {formatDate(tx.date)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-sm font-semibold text-gray-800">
                              -${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>

                            {/* Recategorize button / dropdown */}
                            {recategorizing === tx.id ? (
                              <div className="relative">
                                <select
                                  autoFocus
                                  className="rounded-lg border border-indigo-300 bg-white px-2 py-1 text-xs text-gray-700 shadow-lg outline-none focus:ring-2 focus:ring-indigo-200"
                                  defaultValue=""
                                  onChange={(e) => {
                                    if (e.target.value) {
                                      handleRecategorize(tx.id, b.category, e.target.value);
                                    }
                                  }}
                                  onBlur={() => setRecategorizing(null)}
                                >
                                  <option value="" disabled>
                                    Move to...
                                  </option>
                                  {CATEGORIES.filter((c) => c !== b.category).map((c) => (
                                    <option key={c} value={c}>
                                      {c}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ) : (
                              <button
                                onClick={() => setRecategorizing(tx.id)}
                                className="rounded-lg border border-transparent px-2 py-1 text-xs font-medium text-gray-400 opacity-0 transition group-hover:border-gray-200 group-hover:text-gray-600 group-hover:opacity-100"
                                title="Recategorize this transaction"
                              >
                                {b.icon} {b.category} {"\u270E"}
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

      {/* Collapsible Set Limits Section */}
      <div className="rounded-2xl border border-[var(--border)] bg-white">
        <button
          onClick={() => setShowLimits(!showLimits)}
          className="flex w-full items-center justify-between p-5 text-left"
        >
          <div>
            <h3 className="text-sm font-semibold">Set Limits (Optional)</h3>
            <p className="text-xs text-[var(--text-muted)]">
              Want more structure? Set optional spending limits for any category.
            </p>
          </div>
          <svg
            className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform ${
              showLimits ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showLimits && (
          <div className="border-t border-[var(--border)] p-5">
            <div className="mb-4 space-y-3">
              {mockCategories.map((b) => {
                const pct = b.limit > 0 ? Math.round((b.thisMonth / b.limit) * 100) : 0;
                const over = b.thisMonth > b.limit;
                return (
                  <div key={b.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span>{b.icon}</span>
                      <span className="font-medium">{b.category}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[var(--text-muted)]">
                        ${b.thisMonth} / ${b.limit}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          over ? "text-red-500" : pct > 80 ? "text-amber-500" : "text-emerald-500"
                        }`}
                      >
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full rounded-lg border border-dashed border-[var(--border)] py-2 text-xs font-medium text-[var(--text-muted)] transition hover:border-indigo-300 hover:text-[var(--primary)]"
            >
              {showForm ? "Cancel" : "+ Add or Edit a Limit"}
            </button>

            {showForm && (
              <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
                <form className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
                      Category
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Subscriptions"
                      className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
                      Monthly Limit
                    </label>
                    <input
                      type="number"
                      placeholder="$500"
                      className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="w-full rounded-lg bg-[var(--primary)] py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
                    >
                      Save Limit
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
