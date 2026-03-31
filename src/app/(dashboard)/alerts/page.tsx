"use client";

import { useState } from "react";

interface Alert {
  id: number;
  type: "overspend" | "bill" | "anomaly" | "goal" | "insight";
  title: string;
  message: string;
  severity: "critical" | "warning" | "info" | "success";
  timestamp: string;
  read: boolean;
}

const mockAlerts: Alert[] = [
  {
    id: 1,
    type: "overspend",
    title: "Groceries budget exceeded",
    message: "You have spent $680 of your $600 groceries budget this month. Consider cutting back for the rest of March.",
    severity: "critical",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    type: "anomaly",
    title: "Unusual spending detected",
    message: "John spent $340 at Target, which is 3x higher than your average shopping transaction.",
    severity: "warning",
    timestamp: "5 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "bill",
    title: "Rent payment due in 3 days",
    message: "Your $2,100 rent payment is due on April 1st. Make sure your checking account has sufficient funds.",
    severity: "info",
    timestamp: "8 hours ago",
    read: false,
  },
  {
    id: 4,
    type: "goal",
    title: "Emergency Fund milestone reached",
    message: "Congratulations! You have saved 65% of your Emergency Fund goal. At this rate, you will reach it by October 2026.",
    severity: "success",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: 5,
    type: "insight",
    title: "Weekly spending summary",
    message: "This week your household spent $520. That is 12% less than last week. Dining was your biggest savings category.",
    severity: "info",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: 6,
    type: "overspend",
    title: "Shopping budget at risk",
    message: "Shopping spending is at $340 of $250 limit. You are $90 over budget with 3 days left in the month.",
    severity: "critical",
    timestamp: "2 days ago",
    read: true,
  },
  {
    id: 7,
    type: "anomaly",
    title: "Duplicate charge possible",
    message: "Two charges of $15.99 from Netflix were detected this month. You may want to check for a duplicate subscription.",
    severity: "warning",
    timestamp: "3 days ago",
    read: true,
  },
];

const severityConfig = {
  critical: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-700", dot: "bg-red-500" },
  warning: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
  info: { bg: "bg-blue-50", border: "border-blue-200", badge: "bg-blue-100 text-blue-700", dot: "bg-blue-500" },
  success: { bg: "bg-emerald-50", border: "border-emerald-200", badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
};

const typeIcons: Record<string, string> = {
  overspend: "🔴",
  bill: "📅",
  anomaly: "⚠️",
  goal: "🎯",
  insight: "💡",
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(mockAlerts);

  const markRead = (id: number) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  };

  const dismiss = (id: number) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const unread = alerts.filter((a) => !a.read);
  const read = alerts.filter((a) => a.read);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Agents &amp; Alerts</h1>
        <p className="text-sm text-[var(--text-muted)]">
          AI-generated insights and alerts for your household.
        </p>
      </div>

      {/* Unread */}
      {unread.length > 0 && (
        <div>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--danger)] text-[10px] font-bold text-white">
              {unread.length}
            </span>
            New Alerts
          </h2>
          <div className="space-y-3">
            {unread.map((alert) => {
              const cfg = severityConfig[alert.severity];
              return (
                <div
                  key={alert.id}
                  className={`rounded-2xl border ${cfg.border} ${cfg.bg} p-5`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-xl">{typeIcons[alert.type]}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold">{alert.title}</h3>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${cfg.badge}`}>
                            {alert.severity}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                          {alert.message}
                        </p>
                        <p className="mt-2 text-xs text-[var(--text-muted)]">{alert.timestamp}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => markRead(alert.id)}
                        className="rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--primary)]"
                      >
                        Mark Read
                      </button>
                      <button
                        onClick={() => dismiss(alert.id)}
                        className="rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--danger)]"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Read */}
      {read.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-semibold text-[var(--text-muted)]">
            Earlier
          </h2>
          <div className="space-y-3">
            {read.map((alert) => {
              const cfg = severityConfig[alert.severity];
              return (
                <div
                  key={alert.id}
                  className="rounded-2xl border border-[var(--border)] bg-white p-5 opacity-75 transition hover:opacity-100"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-xl">{typeIcons[alert.type]}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold">{alert.title}</h3>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${cfg.badge}`}>
                            {alert.severity}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                          {alert.message}
                        </p>
                        <p className="mt-2 text-xs text-[var(--text-muted)]">{alert.timestamp}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => dismiss(alert.id)}
                      className="shrink-0 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--danger)]"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
