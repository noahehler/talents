"use client";

import { useState } from "react";

const agents = [
  { id: "overspend", name: "Overspend Agent", description: "Alerts when you exceed budget limits", active: true },
  { id: "anomaly", name: "Anomaly Detection", description: "Flags unusual or suspicious transactions", active: true },
  { id: "bill", name: "Bill Reminder", description: "Notifies you before upcoming bills are due", active: true },
  { id: "goal", name: "Goal Tracker", description: "Celebrates milestones and tracks progress", active: true },
  { id: "insight", name: "Weekly Insights", description: "Summarizes your spending patterns each week", active: false },
];

const connectedAccounts = [
  { id: 1, name: "Chase Checking ****4821", institution: "Chase", type: "Checking" },
  { id: 2, name: "Amex Gold ****1092", institution: "American Express", type: "Credit Card" },
  { id: 3, name: "Ally Savings ****7733", institution: "Ally Bank", type: "Savings" },
];

export default function SettingsPage() {
  const [agentStates, setAgentStates] = useState(
    Object.fromEntries(agents.map((a) => [a.id, a.active]))
  );

  const toggleAgent = (id: string) => {
    setAgentStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Manage your account, household, and preferences.
        </p>
      </div>

      {/* Profile */}
      <section className="rounded-2xl border border-[var(--border)] bg-white p-6">
        <h2 className="mb-4 text-base font-semibold">Profile</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">Full Name</label>
            <input
              type="text"
              defaultValue="Jane Doe"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">Email</label>
            <input
              type="email"
              defaultValue="jane@example.com"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>
        <button className="mt-4 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--primary-hover)]">
          Save Changes
        </button>
      </section>

      {/* Household */}
      <section className="rounded-2xl border border-[var(--border)] bg-white p-6">
        <h2 className="mb-4 text-base font-semibold">Household</h2>
        <div className="mb-4">
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">Invite Code</label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value="SMITH-AB3X-9K2M"
              className="flex-1 rounded-lg border border-[var(--border)] bg-gray-50 px-3 py-2 text-sm font-mono"
            />
            <button className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:border-indigo-200 hover:text-[var(--primary)]">
              Copy
            </button>
          </div>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            Share this code with your partner so they can join your household.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-[var(--text-muted)]">Members</label>
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-[var(--border)] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-100 text-xs font-semibold text-pink-600">JD</div>
                <div>
                  <p className="text-sm font-medium">Jane Doe</p>
                  <p className="text-xs text-[var(--text-muted)]">jane@example.com</p>
                </div>
              </div>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-[var(--primary)]">Admin</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[var(--border)] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-600">JD</div>
                <div>
                  <p className="text-sm font-medium">John Doe</p>
                  <p className="text-xs text-[var(--text-muted)]">john@example.com</p>
                </div>
              </div>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-[var(--text-muted)]">Member</span>
            </div>
          </div>
        </div>
      </section>

      {/* Connected Accounts */}
      <section className="rounded-2xl border border-[var(--border)] bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Connected Accounts</h2>
          <button className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--primary-hover)]">
            + Connect Bank Account
          </button>
        </div>
        <div className="space-y-2">
          {connectedAccounts.map((acc) => (
            <div
              key={acc.id}
              className="flex items-center justify-between rounded-lg border border-[var(--border)] px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm">
                  🏦
                </div>
                <div>
                  <p className="text-sm font-medium">{acc.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {acc.institution} &middot; {acc.type}
                  </p>
                </div>
              </div>
              <button className="text-xs font-medium text-[var(--danger)] transition hover:underline">
                Disconnect
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Subscription */}
      <section className="rounded-2xl border border-[var(--border)] bg-white p-6">
        <h2 className="mb-4 text-base font-semibold">Subscription</h2>
        <div className="flex items-center justify-between rounded-lg border border-indigo-200 bg-indigo-50 px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-[var(--primary)]">Pro Plan</p>
            <p className="text-xs text-[var(--text-muted)]">$9.99/month &middot; Renews Apr 15, 2026</p>
          </div>
          <button className="rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]">
            Manage Billing
          </button>
        </div>
      </section>

      {/* Alert Preferences */}
      <section className="rounded-2xl border border-[var(--border)] bg-white p-6">
        <h2 className="mb-4 text-base font-semibold">Alert Preferences</h2>
        <p className="mb-4 text-sm text-[var(--text-muted)]">
          Choose which AI agents are active for your household.
        </p>
        <div className="space-y-3">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="flex items-center justify-between rounded-lg border border-[var(--border)] px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium">{agent.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{agent.description}</p>
              </div>
              <button
                onClick={() => toggleAgent(agent.id)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  agentStates[agent.id] ? "bg-[var(--primary)]" : "bg-gray-200"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    agentStates[agent.id] ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
