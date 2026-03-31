"use client";

import { useState } from "react";

const allTransactions = [
  { id: 1, date: "2026-03-27", merchant: "Whole Foods Market", category: "Groceries", amount: -142.37, spender: "Jane" },
  { id: 2, date: "2026-03-26", merchant: "Netflix", category: "Entertainment", amount: -15.99, spender: "Shared" },
  { id: 3, date: "2026-03-25", merchant: "Shell Gas Station", category: "Transport", amount: -58.40, spender: "John" },
  { id: 4, date: "2026-03-24", merchant: "Acme Corp - Direct Deposit", category: "Income", amount: 3250.00, spender: "Jane" },
  { id: 5, date: "2026-03-23", merchant: "Amazon", category: "Shopping", amount: -67.99, spender: "John" },
  { id: 6, date: "2026-03-22", merchant: "Starbucks", category: "Dining", amount: -12.50, spender: "Jane" },
  { id: 7, date: "2026-03-21", merchant: "Costco", category: "Groceries", amount: -234.18, spender: "John" },
  { id: 8, date: "2026-03-20", merchant: "Spotify", category: "Entertainment", amount: -9.99, spender: "Shared" },
  { id: 9, date: "2026-03-19", merchant: "Uber", category: "Transport", amount: -24.75, spender: "Jane" },
  { id: 10, date: "2026-03-18", merchant: "Target", category: "Shopping", amount: -89.43, spender: "John" },
  { id: 11, date: "2026-03-17", merchant: "Rent Payment", category: "Housing", amount: -2100.00, spender: "Shared" },
  { id: 12, date: "2026-03-16", merchant: "TechCo Inc - Direct Deposit", category: "Income", amount: 4200.00, spender: "John" },
  { id: 13, date: "2026-03-15", merchant: "Chipotle", category: "Dining", amount: -18.95, spender: "Jane" },
  { id: 14, date: "2026-03-14", merchant: "CVS Pharmacy", category: "Health", amount: -32.50, spender: "John" },
  { id: 15, date: "2026-03-13", merchant: "Electric Company", category: "Utilities", amount: -145.00, spender: "Shared" },
];

const categories = ["All", "Groceries", "Entertainment", "Transport", "Income", "Shopping", "Dining", "Housing", "Health", "Utilities"];

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = allTransactions.filter((tx) => {
    const matchesSearch = tx.merchant.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || tx.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Transactions</h1>
        <p className="text-sm text-[var(--text-muted)]">
          All household transactions in one place.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-[var(--border)] bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-[var(--border)] bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-indigo-500/20"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-gray-50/60">
                <th className="px-6 py-3.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                  Date
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                  Merchant
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                  Category
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                  Spender
                </th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filtered.map((tx) => (
                <tr key={tx.id} className="transition hover:bg-gray-50/50">
                  <td className="whitespace-nowrap px-6 py-4 text-[var(--text-muted)]">
                    {new Date(tx.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4 font-medium">{tx.merchant}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        tx.spender === "Jane"
                          ? "bg-pink-50 text-pink-600"
                          : tx.spender === "John"
                            ? "bg-blue-50 text-blue-600"
                            : "bg-purple-50 text-purple-600"
                      }`}
                    >
                      {tx.spender}
                    </span>
                  </td>
                  <td
                    className={`whitespace-nowrap px-6 py-4 text-right font-semibold ${
                      tx.amount >= 0 ? "text-[var(--success)]" : "text-[var(--danger)]"
                    }`}
                  >
                    {tx.amount >= 0 ? "+" : "-"}${Math.abs(tx.amount).toFixed(2)}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-[var(--text-muted)]">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
