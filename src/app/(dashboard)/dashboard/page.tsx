"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Mock Data ──────────────────────────────────────────────────

const today = new Date(2026, 2, 29);
const dayOfMonth = today.getDate();
const daysInMonth = 31;
const pctMonthElapsed = Math.round((dayOfMonth / daysInMonth) * 100);

const monthlyBudget = 5200;
const income = 8500;
const spending = 4030;

// Current month daily actuals
const dailyPace = monthlyBudget / daysInMonth;
const dailyActuals = [
  0, 1800, 45, 120, 0, 65, 15, 210, 0, 42,
  58, 0, 34, 87, 180, 210, 0, 62, 0, 42,
  89, 46, 69, 0, 68, 177, 0, 78, 34, 0, 0,
];

// Prior month (February) — full month of data
const priorMonthDays = 28;
const priorDailyActuals = [
  0, 1800, 62, 0, 95, 45, 32, 180, 0, 55,
  120, 0, 78, 210, 0, 42, 65, 190, 0, 88,
  0, 56, 135, 0, 72, 48, 210, 95,
];

const spendingPct = Math.round((spending / income) * 100);
const expectedByNow = Math.round(dailyPace * dayOfMonth);

// ─── Net Worth Breakdown ────────────────────────────────────────

const netWorthAccounts = [
  { name: "Checking (Joint)", balance: 8420, type: "cash", icon: "\u{1F3E6}" },
  { name: "Savings (Joint)", balance: 22300, type: "cash", icon: "\u{1F4B0}" },
  { name: "Jane\u2019s 401(k)", balance: 48200, type: "investment", icon: "\u{1F4C8}" },
  { name: "John\u2019s 401(k)", balance: 38600, type: "investment", icon: "\u{1F4C8}" },
  { name: "Brokerage (Joint)", balance: 12830, type: "investment", icon: "\u{1F4CA}" },
  { name: "Credit Card (Visa)", balance: -3200, type: "debt", icon: "\u{1F4B3}" },
  { name: "Credit Card (Amex)", balance: -1800, type: "debt", icon: "\u{1F4B3}" },
  { name: "Student Loan (Jane)", balance: -1000, type: "debt", icon: "\u{1F393}" },
];
const totalNetWorth = netWorthAccounts.reduce((s, a) => s + a.balance, 0);
const lastMonthNetWorth = 121500;

// ─── Income Breakdown ───────────────────────────────────────────

const incomeItems = [
  { source: "Acme Corp (Jane)", amount: 3250, date: "Mar 15", type: "salary" },
  { source: "Acme Corp (Jane)", amount: 3250, date: "Mar 1", type: "salary" },
  { source: "TechStart Inc (John)", amount: 1800, date: "Mar 10", type: "salary" },
  { source: "Dividend - VTSAX", amount: 125, date: "Mar 20", type: "investment" },
  { source: "Cashback Rewards", amount: 75, date: "Mar 18", type: "other" },
];

// ─── Spending Breakdown ─────────────────────────────────────────

const spendingByCategory = [
  { name: "Housing", amount: 2100, color: "bg-indigo-500", lastMonth: 2100 },
  { name: "Groceries", amount: 680, color: "bg-purple-500", lastMonth: 580 },
  { name: "Transport", amount: 420, color: "bg-blue-500", lastMonth: 390 },
  { name: "Shopping", amount: 340, color: "bg-amber-500", lastMonth: 260 },
  { name: "Entertainment", amount: 280, color: "bg-pink-500", lastMonth: 210 },
  { name: "Dining", amount: 210, color: "bg-emerald-500", lastMonth: 310 },
];
const maxSpend = Math.max(...spendingByCategory.map((c) => c.amount));

// ─── Portfolio / Investments ────────────────────────────────────

const portfolioHoldings = [
  { name: "VTSAX", label: "Total Stock Market", value: 42800, change: 3.2, allocation: 43 },
  { name: "VBTLX", label: "Total Bond Market", value: 18200, change: -0.4, allocation: 18 },
  { name: "VTIAX", label: "International Stock", value: 15600, change: 1.8, allocation: 16 },
  { name: "AAPL", label: "Apple Inc.", value: 8400, change: 5.1, allocation: 8 },
  { name: "BTC", label: "Bitcoin", value: 6200, change: -2.3, allocation: 6 },
  { name: "Cash", label: "Money Market", value: 8430, change: 0.3, allocation: 9 },
];
const totalPortfolio = portfolioHoldings.reduce((s, h) => s + h.value, 0);
const portfolioChangeTotal = 2840;

// ─── Alerts ─────────────────────────────────────────────────────

const alerts = [
  { title: "Dining spend up 40% this week", severity: "warning", detail: "You two spent $87 on dining this week vs $62 avg." },
  { title: "Electric bill due in 3 days", severity: "info", detail: "Duke Energy - estimated $95 based on last month." },
  { title: "Groceries budget 85% used", severity: "warning", detail: "$680 of $800 limit with 3 days left in the month." },
];

// ─── Goals ──────────────────────────────────────────────────────

const goals = [
  { name: "Hawaii Vacation", target: 5000, saved: 3200, icon: "\u{1F334}" },
  { name: "Emergency Fund", target: 15000, saved: 9750, icon: "\u{1F6E1}\uFE0F" },
  { name: "New Car", target: 30000, saved: 8400, icon: "\u{1F697}" },
];

// ─── Recent transactions ────────────────────────────────────────

const recentTransactions = [
  { id: 1, merchant: "Whole Foods Market", category: "Groceries", amount: -142.37, date: "Mar 27", spender: "Jane" },
  { id: 2, merchant: "Netflix", category: "Entertainment", amount: -15.99, date: "Mar 26", spender: "Shared" },
  { id: 3, merchant: "Shell Gas Station", category: "Transport", amount: -58.40, date: "Mar 25", spender: "John" },
  { id: 4, merchant: "Direct Deposit - Acme Corp", category: "Income", amount: 3250.00, date: "Mar 24", spender: "Jane" },
  { id: 5, merchant: "Amazon", category: "Shopping", amount: -67.99, date: "Mar 23", spender: "John" },
];

// ─── Welcome Message ────────────────────────────────────────────

function getWelcomeMessage() {
  return {
    lastLogin: "2 days ago",
    sinceLastLogin: [
      { label: "5 new transactions", icon: "\u{1F4B3}" },
      { label: "$342 spent since last visit", icon: "\u{1F4B8}" },
      { label: "Groceries up 12% this week", icon: "\u{1F6D2}" },
      { label: "Hawaii goal hit 64%!", icon: "\u{1F389}" },
    ],
  };
}

// ─── Daily transaction map ──────────────────────────────────────

interface DayTx { merchant: string; category: string; amount: number; spender: string }

const transactionsByDay: Record<number, DayTx[]> = {
  2: [{ merchant: "Greenwood Apts", category: "Housing", amount: 1800, spender: "Shared" }],
  3: [{ merchant: "Costco", category: "Groceries", amount: 45, spender: "Shared" }],
  4: [{ merchant: "Shell", category: "Transport", amount: 58, spender: "John" }, { merchant: "Amazon", category: "Shopping", amount: 62, spender: "Jane" }],
  6: [{ merchant: "Netflix", category: "Entertainment", amount: 15.49, spender: "Shared" }, { merchant: "Spotify", category: "Entertainment", amount: 16.99, spender: "Shared" }, { merchant: "CVS", category: "Health", amount: 32, spender: "Jane" }],
  7: [{ merchant: "Apple TV+", category: "Entertainment", amount: 9.99, spender: "Shared" }],
  8: [{ merchant: "Trader Joe\u2019s", category: "Groceries", amount: 64, spender: "Jane" }, { merchant: "Chick-fil-A", category: "Dining", amount: 14.50, spender: "John" }, { merchant: "AMC Theatres", category: "Entertainment", amount: 34, spender: "Shared" }, { merchant: "Target", category: "Shopping", amount: 78, spender: "Shared" }],
  10: [{ merchant: "Uber", category: "Transport", amount: 42, spender: "Shared" }],
  11: [{ merchant: "Shell", category: "Transport", amount: 58, spender: "John" }],
  13: [{ merchant: "Home Depot", category: "Housing", amount: 34, spender: "Shared" }],
  14: [{ merchant: "Olive Garden", category: "Dining", amount: 87, spender: "Shared" }],
  15: [{ merchant: "Costco", category: "Groceries", amount: 210, spender: "Shared" }, { merchant: "TopGolf", category: "Entertainment", amount: 85, spender: "Shared" }],
  16: [{ merchant: "Amazon", category: "Shopping", amount: 62, spender: "Jane" }],
  18: [{ merchant: "Starbucks", category: "Dining", amount: 12.40, spender: "Jane" }, { merchant: "Roto-Rooter", category: "Housing", amount: 272, spender: "Shared" }],
  20: [{ merchant: "Aldi", category: "Groceries", amount: 42, spender: "John" }],
  21: [{ merchant: "Uber Eats", category: "Dining", amount: 46, spender: "Shared" }, { merchant: "Jiffy Lube", category: "Transport", amount: 89, spender: "Shared" }],
  22: [{ merchant: "Shell", category: "Transport", amount: 69, spender: "Jane" }],
  23: [{ merchant: "TJ Maxx", category: "Shopping", amount: 34, spender: "Jane" }, { merchant: "Amazon", category: "Shopping", amount: 45, spender: "Shared" }],
  25: [{ merchant: "Amazon Fresh", category: "Groceries", amount: 177, spender: "Shared" }],
  27: [{ merchant: "Whole Foods", category: "Groceries", amount: 142.37, spender: "Jane" }],
  28: [{ merchant: "Panera Bread", category: "Dining", amount: 18, spender: "John" }],
  29: [{ merchant: "Duke Energy", category: "Utilities", amount: 95, spender: "Shared" }, { merchant: "AT&T", category: "Utilities", amount: 50, spender: "Shared" }],
};

// ─── Spender Badge ──────────────────────────────────────────────

function SpenderBadge({ name }: { name: string }) {
  const cls = name === "Jane" ? "bg-pink-50 text-pink-600"
    : name === "John" ? "bg-blue-50 text-blue-600"
    : "bg-purple-50 text-purple-600";
  return <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${cls}`}>{name}</span>;
}

// ─── Expandable Stat Card ───────────────────────────────────────

function StatCard({
  label, children, expandedContent, isExpanded, onToggle,
}: {
  label: string;
  children: React.ReactNode;
  expandedContent: React.ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`rounded-2xl border bg-white transition-shadow ${isExpanded ? "border-indigo-200 shadow-lg col-span-full" : "border-[var(--border)] hover:shadow-md cursor-pointer"}`}>
      <button onClick={onToggle} className="w-full p-6 text-left">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium tracking-wide text-[var(--text-muted)] uppercase">{label}</p>
          <svg className={`h-4 w-4 text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        {children}
      </button>
      {isExpanded && (
        <div className="border-t border-[var(--border)] px-6 pb-6">
          {expandedContent}
        </div>
      )}
    </div>
  );
}

// ─── Pace Chart ─────────────────────────────────────────────────

function PaceChart() {
  const W = 800;
  const H = 220;
  const PAD = { top: 20, right: 20, bottom: 30, left: 50 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const maxVal = Math.max(monthlyBudget * 1.05, spending * 1.15);
  const dailyAvgSoFar = spending / dayOfMonth;
  const projectedEnd = Math.round(dailyAvgSoFar * daysInMonth);
  const diff = expectedByNow - spending;
  const diffLabel = diff >= 0 ? `$${diff.toLocaleString()} under` : `$${Math.abs(diff).toLocaleString()} over`;

  const [hoverDay, setHoverDay] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showPriorMonth, setShowPriorMonth] = useState(true);

  const xScale = (d: number) => PAD.left + ((d - 1) / (daysInMonth - 1)) * chartW;
  const yScale = (v: number) => PAD.top + chartH - (v / maxVal) * chartH;

  // Current month cumulative
  const cumulativeByDay: Record<number, number> = {};
  const actualPts: { x: number; y: number; day: number; cumulative: number }[] = [];
  let cumulative = 0;
  for (let d = 1; d <= dayOfMonth; d++) {
    cumulative += dailyActuals[d - 1] || 0;
    cumulativeByDay[d] = cumulative;
    actualPts.push({ x: xScale(d), y: yScale(cumulative), day: d, cumulative });
  }

  // Prior month cumulative (mapped to same x-axis scale)
  const priorPts: { x: number; y: number }[] = [];
  let priorCum = 0;
  for (let d = 1; d <= priorMonthDays; d++) {
    priorCum += priorDailyActuals[d - 1] || 0;
    // Map prior month days onto current month x-axis (normalize to 0-1)
    const normX = PAD.left + ((d - 1) / (priorMonthDays - 1)) * chartW;
    priorPts.push({ x: normX, y: yScale(priorCum) });
  }

  // Catmull-Rom smooth curve
  function smoothPath(pts: { x: number; y: number }[]): string {
    if (pts.length < 2) return "";
    let path = `M ${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(i - 1, 0)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(i + 2, pts.length - 1)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      path += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
    }
    return path;
  }

  const actualLine = smoothPath(actualPts);
  const lastPt = actualPts[actualPts.length - 1];
  const actualArea = actualLine + ` L ${lastPt.x},${PAD.top + chartH} L ${actualPts[0].x},${PAD.top + chartH} Z`;

  const priorLine = smoothPath(priorPts);

  const paceEndX = xScale(daysInMonth);
  const paceEndY = yScale(monthlyBudget);
  const projEndY = yScale(projectedEnd);

  const yTicks = [0, maxVal * 0.25, maxVal * 0.5, maxVal * 0.75, maxVal];
  const xLabels = [1, 8, 15, 22, daysInMonth];

  const activeDay = hoverDay || null;
  const activePt = activeDay ? actualPts.find((p) => p.day === activeDay) : null;
  const activeDaySpent = activeDay ? (dailyActuals[activeDay - 1] || 0) : 0;
  const activeDayCumulative = activeDay ? (cumulativeByDay[activeDay] || 0) : 0;
  const activeDayTxs = activeDay ? (transactionsByDay[activeDay] || []) : [];
  const selectedTxs = selectedDay ? (transactionsByDay[selectedDay] || []) : [];
  const selectedDaySpent = selectedDay ? (dailyActuals[selectedDay - 1] || 0) : 0;

  function formatDayDate(day: number) {
    return new Date(2026, 2, day).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">Monthly Spending</h2>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold">${(income - spending).toLocaleString()} left</span>
            <span className="text-sm text-[var(--text-muted)]">out of ${income.toLocaleString()} budgeted</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPriorMonth(!showPriorMonth)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
              showPriorMonth ? "border-orange-200 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-400 hover:bg-gray-50"
            }`}
          >
            <div className={`h-0.5 w-3 rounded ${showPriorMonth ? "bg-orange-400" : "bg-gray-300"}`} />
            Feb
          </button>
          <Link href="/budgets" className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)] hover:text-[var(--primary)] transition">
            Details
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full cursor-crosshair" style={{ height: "auto", maxHeight: 260 }} onMouseLeave={() => setHoverDay(null)}>
          {yTicks.map((val, i) => (
            <g key={i}>
              <line x1={PAD.left} y1={yScale(val)} x2={W - PAD.right} y2={yScale(val)} stroke="#f1f5f9" strokeWidth="1" />
              <text x={PAD.left - 8} y={yScale(val) + 4} textAnchor="end" fontSize="10" fill="#94a3b8">
                ${val >= 1000 ? `${(val / 1000).toFixed(1)}k` : Math.round(val)}
              </text>
            </g>
          ))}

          {xLabels.map((d) => (
            <text key={d} x={xScale(d)} y={H - 8} textAnchor="middle" fontSize="10" fill="#94a3b8">{d}</text>
          ))}

          {/* Expected pace (dashed amber) */}
          <line x1={xScale(1)} y1={yScale(dailyPace)} x2={paceEndX} y2={paceEndY} stroke="#f59e0b" strokeWidth="2" strokeDasharray="8,5" opacity="0.7" />

          {/* Projected (dashed light) */}
          <line x1={lastPt.x} y1={lastPt.y} x2={paceEndX} y2={projEndY} stroke="#a5b4fc" strokeWidth="1.5" strokeDasharray="6,4" opacity="0.5" />

          {/* Prior month ghost line */}
          {showPriorMonth && (
            <path d={priorLine} fill="none" stroke="#fb923c" strokeWidth="2" strokeDasharray="6,4" opacity="0.45" />
          )}

          {/* Current month fill + line */}
          <defs>
            <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <path d={actualArea} fill="url(#spendGradient)" />
          <path d={actualLine} fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Hover state */}
          {activePt && (
            <>
              <line x1={activePt.x} y1={PAD.top} x2={activePt.x} y2={PAD.top + chartH} stroke="#6366f1" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
              <circle cx={activePt.x} cy={activePt.y} r="5" fill="#6366f1" />
              <circle cx={activePt.x} cy={activePt.y} r="9" fill="#6366f1" opacity="0.15" />
              <g transform={`translate(${activePt.x < W / 2 ? activePt.x + 14 : activePt.x - 154}, ${Math.max(PAD.top, activePt.y - 40)})`}>
                <rect x="0" y="0" width="140" height={activeDayTxs.length > 0 ? 62 : 48} rx="8" fill="white" stroke="#e2e8f0" strokeWidth="1" filter="drop-shadow(0 2px 8px rgba(0,0,0,0.08))" />
                <text x="10" y="18" fontSize="11" fontWeight="600" fill="#1e293b">{formatDayDate(activeDay!)}</text>
                <text x="10" y="33" fontSize="10" fill="#64748b">Spent: ${activeDaySpent.toLocaleString()} &bull; Total: ${activeDayCumulative.toLocaleString()}</text>
                {activeDayTxs.length > 0 && (
                  <text x="10" y="52" fontSize="9" fill="#818cf8" fontWeight="500">Click to see {activeDayTxs.length} transaction{activeDayTxs.length !== 1 ? "s" : ""}</text>
                )}
              </g>
            </>
          )}

          {selectedDay && !hoverDay && (() => {
            const selPt = actualPts.find((p) => p.day === selectedDay);
            return selPt ? (<><line x1={selPt.x} y1={PAD.top} x2={selPt.x} y2={PAD.top + chartH} stroke="#6366f1" strokeWidth="1.5" opacity="0.3" /><circle cx={selPt.x} cy={selPt.y} r="6" fill="#6366f1" /></>) : null;
          })()}

          {!activePt && (
            <>
              <circle cx={lastPt.x} cy={lastPt.y} r="5" fill="#22c55e" />
              <circle cx={lastPt.x} cy={lastPt.y} r="8" fill="#22c55e" opacity="0.2" />
              <g transform={`translate(${lastPt.x + 12}, ${lastPt.y - 4})`}>
                <rect x="0" y="-12" width={diff >= 0 ? 78 : 72} height="24" rx="12" fill="#22c55e" />
                <text x={diff >= 0 ? 39 : 36} y="3" textAnchor="middle" fontSize="11" fontWeight="600" fill="white">{diffLabel}</text>
              </g>
            </>
          )}

          {actualPts.map((pt) => (
            <rect key={pt.day} x={pt.x - chartW / dayOfMonth / 2} y={PAD.top} width={chartW / dayOfMonth} height={chartH} fill="transparent"
              onMouseEnter={() => setHoverDay(pt.day)} onClick={() => setSelectedDay(selectedDay === pt.day ? null : pt.day)} style={{ cursor: "pointer" }} />
          ))}
        </svg>
      </div>

      <div className="mt-2 flex items-center gap-5 text-xs text-gray-500">
        <div className="flex items-center gap-1.5"><div className="h-0.5 w-4 rounded-full bg-green-500" /><span>This month</span></div>
        {showPriorMonth && <div className="flex items-center gap-1.5"><div className="h-0 w-4 border-t-2 border-dashed border-orange-400" /><span>Last month (Feb)</span></div>}
        <div className="flex items-center gap-1.5"><div className="h-0 w-4 border-t-2 border-dashed border-amber-400" /><span>Expected pace</span></div>
        <div className="flex items-center gap-1.5"><div className="h-0 w-4 border-t-2 border-dashed border-indigo-300" /><span>Projected</span></div>
      </div>

      {selectedDay && (
        <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/40 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-indigo-100">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-800">{formatDayDate(selectedDay)}</span>
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-600">${selectedDaySpent.toLocaleString()} spent</span>
            </div>
            <button onClick={() => setSelectedDay(null)} className="rounded-lg p-1 text-gray-400 hover:bg-white hover:text-gray-600 transition">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          {selectedTxs.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-gray-400">No transactions on this day.</div>
          ) : (
            <div className="divide-y divide-indigo-100">
              {selectedTxs.map((tx, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3 hover:bg-white/60 transition">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{tx.merchant}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-400">{tx.category}</span>
                      <SpenderBadge name={tx.spender} />
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">-${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Page ───────────────────────────────────────────────────────

export default function DashboardPage() {
  const [welcomeDismissed, setWelcomeDismissed] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const welcome = getWelcomeMessage();

  const toggle = (key: string) => setExpandedCard(expandedCard === key ? null : key);

  return (
    <div className="space-y-6">
      {/* Welcome Back */}
      {!welcomeDismissed && (
        <div className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-6">
          <button onClick={() => setWelcomeDismissed(true)} className="absolute right-4 top-4 rounded-lg p-1 text-gray-400 transition hover:bg-white hover:text-gray-600">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <div className="flex items-start gap-4">
            <span className="text-3xl">{"\u{1F44B}"}</span>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900">Welcome back!</h2>
              <p className="mb-3 text-sm text-gray-500">Last login: {welcome.lastLogin} &mdash; here&apos;s what happened while you were away:</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {welcome.sinceLastLogin.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 rounded-lg bg-white/70 px-3 py-2 text-sm">
                    <span className="text-base">{item.icon}</span>
                    <span className="font-medium text-gray-700">{item.label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm font-medium text-indigo-600">
                {"\u{1F9E0}"} Overall you&apos;re in great shape &mdash; spending is under pace and your Hawaii fund just crossed 64%. Keep it up!
              </p>
            </div>
          </div>
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-[var(--text-muted)]">Here&apos;s how your household is doing this month. Click any card to drill in.</p>
      </div>

      {/* Expandable Top Cards */}
      <div className={`grid gap-4 ${expandedCard ? "grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-4"}`}>

        {/* Net Worth */}
        {(!expandedCard || expandedCard === "networth") && (
          <StatCard label="Net Worth" isExpanded={expandedCard === "networth"} onToggle={() => toggle("networth")}
            expandedContent={
              <div className="pt-4 space-y-3">
                <div className="grid gap-3 sm:grid-cols-3 mb-4">
                  <div className="rounded-xl bg-emerald-50 p-3 text-center">
                    <p className="text-[10px] uppercase tracking-wider text-emerald-500 font-semibold">Cash</p>
                    <p className="text-lg font-bold text-emerald-700">${netWorthAccounts.filter(a => a.type === "cash").reduce((s, a) => s + a.balance, 0).toLocaleString()}</p>
                  </div>
                  <div className="rounded-xl bg-indigo-50 p-3 text-center">
                    <p className="text-[10px] uppercase tracking-wider text-indigo-500 font-semibold">Investments</p>
                    <p className="text-lg font-bold text-indigo-700">${netWorthAccounts.filter(a => a.type === "investment").reduce((s, a) => s + a.balance, 0).toLocaleString()}</p>
                  </div>
                  <div className="rounded-xl bg-red-50 p-3 text-center">
                    <p className="text-[10px] uppercase tracking-wider text-red-500 font-semibold">Debt</p>
                    <p className="text-lg font-bold text-red-600">${Math.abs(netWorthAccounts.filter(a => a.type === "debt").reduce((s, a) => s + a.balance, 0)).toLocaleString()}</p>
                  </div>
                </div>
                {netWorthAccounts.map((a, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{a.icon}</span>
                      <div>
                        <p className="text-sm font-medium">{a.name}</p>
                        <p className="text-xs text-gray-400 capitalize">{a.type}</p>
                      </div>
                    </div>
                    <span className={`text-sm font-semibold ${a.balance >= 0 ? "text-gray-800" : "text-red-600"}`}>
                      {a.balance < 0 ? "-" : ""}${Math.abs(a.balance).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            }
          >
            <p className="mt-2 text-3xl font-extrabold">${totalNetWorth.toLocaleString()}</p>
            <p className="mt-1 text-xs text-[var(--success)]">+{((totalNetWorth - lastMonthNetWorth) / lastMonthNetWorth * 100).toFixed(1)}% from last month</p>
          </StatCard>
        )}

        {/* Income */}
        {(!expandedCard || expandedCard === "income") && (
          <StatCard label="Income (March)" isExpanded={expandedCard === "income"} onToggle={() => toggle("income")}
            expandedContent={
              <div className="pt-4 space-y-2">
                {incomeItems.map((item, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
                    <div>
                      <p className="text-sm font-medium">{item.source}</p>
                      <p className="text-xs text-gray-400">{item.date} &middot; <span className="capitalize">{item.type}</span></p>
                    </div>
                    <span className="text-sm font-semibold text-emerald-600">+${item.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            }
          >
            <p className="mt-2 text-3xl font-extrabold text-[var(--success)]">${income.toLocaleString()}</p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{incomeItems.length} deposits received</p>
          </StatCard>
        )}

        {/* Spending */}
        {(!expandedCard || expandedCard === "spending") && (
          <StatCard label="Spending (March)" isExpanded={expandedCard === "spending"} onToggle={() => toggle("spending")}
            expandedContent={
              <div className="pt-4 space-y-3">
                {spendingByCategory.map((cat) => {
                  const changePct = cat.lastMonth > 0 ? Math.round(((cat.amount - cat.lastMonth) / cat.lastMonth) * 100) : 0;
                  return (
                    <Link key={cat.name} href="/budgets" className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3 group hover:bg-indigo-50 transition">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className={`h-3 w-3 rounded-full ${cat.color}`} />
                        <span className="text-sm font-medium group-hover:text-[var(--primary)]">{cat.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs ${changePct > 10 ? "text-red-500" : changePct < -10 ? "text-emerald-500" : "text-gray-400"}`}>
                          {changePct > 0 ? "+" : ""}{changePct}%
                        </span>
                        <span className="text-sm font-semibold w-16 text-right">${cat.amount.toLocaleString()}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            }
          >
            <p className="mt-2 text-3xl font-extrabold text-[var(--danger)]">${spending.toLocaleString()}</p>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>{spendingPct}% of income</span>
                <span>${(income - spending).toLocaleString()} left</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${spendingPct}%` }} />
              </div>
            </div>
          </StatCard>
        )}

        {/* Alerts */}
        {(!expandedCard || expandedCard === "alerts") && (
          <StatCard label="Active Alerts" isExpanded={expandedCard === "alerts"} onToggle={() => toggle("alerts")}
            expandedContent={
              <div className="pt-4 space-y-2">
                {alerts.map((a, i) => (
                  <div key={i} className="rounded-lg border border-gray-100 bg-gray-50 p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`h-2 w-2 rounded-full ${a.severity === "warning" ? "bg-amber-400" : "bg-indigo-400"}`} />
                      <span className="text-sm font-semibold">{a.title}</span>
                    </div>
                    <p className="text-xs text-gray-500 ml-4">{a.detail}</p>
                  </div>
                ))}
                <Link href="/alerts" className="block text-center text-xs font-medium text-[var(--primary)] hover:underline pt-2">
                  View all alerts &rarr;
                </Link>
              </div>
            }
          >
            <p className="mt-2 text-3xl font-extrabold">{alerts.length}</p>
            <div className="mt-3 space-y-1.5">
              {alerts.map((a, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className={`h-1.5 w-1.5 rounded-full ${a.severity === "warning" ? "bg-[var(--warning)]" : "bg-indigo-400"}`} />
                  <span className="truncate text-[var(--text-muted)]">{a.title}</span>
                </div>
              ))}
            </div>
          </StatCard>
        )}
      </div>

      {/* Spending Pace Chart */}
      <PaceChart />

      {/* Portfolio + Recent Transactions row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Portfolio / Investments */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-semibold">Portfolio</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold">${totalPortfolio.toLocaleString()}</span>
              <span className="text-xs font-semibold text-emerald-600">+${portfolioChangeTotal.toLocaleString()} this month</span>
            </div>
          </div>
          <div className="space-y-2">
            {portfolioHoldings.map((h) => (
              <div key={h.name} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3 hover:bg-indigo-50 transition group">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-bold text-indigo-600 shadow-sm group-hover:shadow">
                    {h.name.slice(0, 3)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{h.name}</p>
                    <p className="text-xs text-gray-400">{h.label}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">${h.value.toLocaleString()}</p>
                  <p className={`text-xs font-medium ${h.change >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                    {h.change >= 0 ? "+" : ""}{h.change}%
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-1 text-xs text-gray-400">
            <span>{"\u{1F9E0}"}</span>
            <span>Portfolio Agent monitors daily. Last check: 2 hours ago.</span>
          </div>
        </div>

        {/* Recent transactions */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-base font-semibold">Recent Transactions</h2>
            <Link href="/transactions" className="text-xs font-medium text-[var(--primary)] hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((tx) => (
              <Link key={tx.id} href="/budgets" className="flex items-center justify-between rounded-lg border border-[var(--border)] px-4 py-3 hover:border-indigo-200 hover:bg-indigo-50/30 transition group">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium group-hover:text-[var(--primary)]">{tx.merchant}</p>
                  <div className="mt-0.5 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span>{tx.date}</span><span>&#183;</span><span>{tx.category}</span><span>&#183;</span>
                    <SpenderBadge name={tx.spender} />
                  </div>
                </div>
                <span className={`text-sm font-semibold ${tx.amount >= 0 ? "text-[var(--success)]" : "text-[var(--text)]"}`}>
                  {tx.amount >= 0 ? "+" : ""}{tx.amount < 0 ? "-" : ""}${Math.abs(tx.amount).toFixed(2)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Spending by Category + Goals */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
          <h2 className="mb-6 text-base font-semibold">Spending by Category</h2>
          <div className="space-y-4">
            {spendingByCategory.map((cat) => (
              <Link key={cat.name} href="/budgets" className="block group">
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium group-hover:text-[var(--primary)] transition">{cat.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">${cat.lastMonth} last mo</span>
                    <span className="text-[var(--text-muted)] font-semibold">${cat.amount}</span>
                  </div>
                </div>
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                  <div className={`h-full rounded-full ${cat.color} transition-all`} style={{ width: `${(cat.amount / maxSpend) * 100}%` }} />
                  {/* Last month ghost bar */}
                  <div className="absolute top-0 h-full rounded-full border-r-2 border-dashed border-gray-300" style={{ width: `${(cat.lastMonth / maxSpend) * 100}%` }} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold">Goal Progress</h2>
            <Link href="/goals" className="text-xs font-medium text-[var(--primary)] hover:underline">Manage goals</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-1">
            {goals.map((goal) => {
              const pct = Math.round((goal.saved / goal.target) * 100);
              return (
                <Link key={goal.name} href="/goals" className="rounded-2xl border border-[var(--border)] bg-white p-6 hover:border-indigo-200 hover:shadow-sm transition group">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-2xl">{goal.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold group-hover:text-[var(--primary)]">{goal.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">${goal.saved.toLocaleString()} of ${goal.target.toLocaleString()}</p>
                    </div>
                    <span className="text-sm font-bold text-[var(--primary)]">{pct}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-[var(--primary)]" style={{ width: `${pct}%` }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
