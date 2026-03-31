"use client";

import { useState } from "react";

const CATEGORIES = [
  { value: "coffee", label: "Coffee", emoji: "\u2615" },
  { value: "dining", label: "Dining", emoji: "\u{1F355}" },
  { value: "shopping", label: "Shopping", emoji: "\u{1F6CD}\uFE0F" },
  { value: "gaming", label: "Gaming", emoji: "\u{1F3AE}" },
  { value: "hobbies", label: "Hobbies", emoji: "\u{1F3A8}" },
  { value: "other", label: "Other", emoji: "\u{1F4B8}" },
] as const;

type Category = (typeof CATEGORIES)[number]["value"];

interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: Category;
  date: string;
}

interface Partner {
  name: string;
  monthlyAllowance: number;
  spent: number;
  transactions: Transaction[];
}

// Mock data
const mockPartners: [Partner, Partner] = [
  {
    name: "Sarah",
    monthlyAllowance: 200,
    spent: 127.5,
    transactions: [
      {
        id: "1",
        amount: 42.0,
        description: "New novel + bookmark",
        category: "shopping",
        date: "Mar 26",
      },
      {
        id: "2",
        amount: 35.5,
        description: "Brunch with friends",
        category: "dining",
        date: "Mar 24",
      },
      {
        id: "3",
        amount: 28.0,
        description: "Watercolor supplies",
        category: "hobbies",
        date: "Mar 22",
      },
      {
        id: "4",
        amount: 22.0,
        description: "Specialty coffee beans",
        category: "coffee",
        date: "Mar 20",
      },
    ],
  },
  {
    name: "David",
    monthlyAllowance: 200,
    spent: 172.35,
    transactions: [
      {
        id: "5",
        amount: 59.99,
        description: "New game pre-order",
        category: "gaming",
        date: "Mar 25",
      },
      {
        id: "6",
        amount: 48.0,
        description: "Disc golf discs",
        category: "hobbies",
        date: "Mar 23",
      },
      {
        id: "7",
        amount: 34.36,
        description: "Pizza night with guys",
        category: "dining",
        date: "Mar 21",
      },
      {
        id: "8",
        amount: 30.0,
        description: "Coffee shop work sessions",
        category: "coffee",
        date: "Mar 19",
      },
    ],
  },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function getCategoryEmoji(category: Category): string {
  return CATEGORIES.find((c) => c.value === category)?.emoji ?? "\u{1F4B8}";
}

export default function FunMoneyPage() {
  const [partners] = useState(mockPartners);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("other");
  const [activePartner, setActivePartner] = useState(0);

  const partner1 = partners[0];
  const partner2 = partners[1];
  const remaining1 = partner1.monthlyAllowance - partner1.spent;
  const remaining2 = partner2.monthlyAllowance - partner2.spent;
  const leader = remaining1 > remaining2 ? partner1 : partner2;
  const diff = Math.abs(remaining1 - remaining2);
  const spentPercent1 = (partner1.spent / partner1.monthlyAllowance) * 100;
  const spentPercent2 = (partner2.spent / partner2.monthlyAllowance) * 100;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production this would POST to the API
    alert(
      `Added ${formatCurrency(Number(amount))} for "${description}" to ${partners[activePartner].name}'s fun money`
    );
    setAmount("");
    setDescription("");
    setCategory("other");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">
            Fun Money {"\u{1F389}"}
          </h1>
          <p className="text-gray-500">
            Your personal spending allowances &mdash; no questions asked, no
            guilt required.
          </p>
        </div>

        {/* Comparison banner */}
        <div className="mb-8 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 text-center shadow-sm">
          <p className="text-lg font-medium text-amber-800">
            {leader.name} has {formatCurrency(diff)} more fun money left this
            month {"\u{1F451}"}
          </p>
        </div>

        {/* Partner cards side by side */}
        <div className="mb-10 grid gap-6 md:grid-cols-2">
          {[partner1, partner2].map((partner, idx) => {
            const remaining = partner.monthlyAllowance - partner.spent;
            const pct = (partner.spent / partner.monthlyAllowance) * 100;
            const isLeader = partner.name === leader.name;
            const borderColor =
              idx === 0 ? "border-purple-200" : "border-pink-200";
            const accentBg =
              idx === 0 ? "from-purple-50 to-white" : "from-pink-50 to-white";
            const barColor =
              idx === 0 ? "bg-purple-500" : "bg-pink-500";
            const barTrack =
              idx === 0 ? "bg-purple-100" : "bg-pink-100";

            return (
              <div
                key={partner.name}
                className={`rounded-2xl border ${borderColor} bg-gradient-to-br ${accentBg} p-6 shadow-sm`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">
                    {partner.name} {isLeader && "\u{1F451}"}
                  </h2>
                  <span className="text-sm font-medium text-gray-400">
                    {formatCurrency(partner.monthlyAllowance)}/mo
                  </span>
                </div>

                {/* Remaining amount */}
                <div className="mb-1 text-3xl font-bold text-gray-900">
                  {formatCurrency(remaining)}
                  <span className="ml-2 text-base font-normal text-gray-400">
                    remaining
                  </span>
                </div>

                {/* Progress bar */}
                <div className={`mb-1 mt-3 h-3 overflow-hidden rounded-full ${barTrack}`}>
                  <div
                    className={`h-full rounded-full ${barColor} transition-all duration-500`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
                <p className="mb-5 text-xs text-gray-400">
                  {formatCurrency(partner.spent)} of{" "}
                  {formatCurrency(partner.monthlyAllowance)} spent
                </p>

                {/* Transactions */}
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-400">
                  This Month&apos;s Fun Spending
                </h3>
                <div className="space-y-2.5">
                  {partner.transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between rounded-xl bg-white/70 px-4 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">
                          {getCategoryEmoji(tx.category)}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            {tx.description}
                          </p>
                          <p className="text-xs text-gray-400">{tx.date}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        -{formatCurrency(tx.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Fun Money Transaction */}
        <div className="mb-10 rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
          <h2 className="mb-5 text-xl font-bold text-gray-900">
            Add Fun Money Transaction
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Who is this for? */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-600">
                Who is this for?
              </label>
              <div className="flex gap-3">
                {partners.map((p, i) => (
                  <button
                    type="button"
                    key={p.name}
                    onClick={() => setActivePartner(i)}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                      activePartner === i
                        ? "bg-indigo-100 text-indigo-700 ring-2 ring-indigo-400"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="amount"
                  className="mb-1.5 block text-sm font-medium text-gray-600"
                >
                  Amount
                </label>
                <input
                  id="amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-gray-700 shadow-sm transition focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div>
                <label
                  htmlFor="category"
                  className="mb-1.5 block text-sm font-medium text-gray-600"
                >
                  Category
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-gray-700 shadow-sm transition focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.emoji} {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-1.5 block text-sm font-medium text-gray-600"
              >
                Description
              </label>
              <input
                id="description"
                type="text"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What did you spend on?"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-gray-700 shadow-sm transition focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition-all hover:shadow-xl"
            >
              Add Transaction
            </button>
          </form>
        </div>

        {/* Leaderboard */}
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-6 shadow-sm">
          <h2 className="mb-6 text-center text-xl font-bold text-gray-900">
            Fun Money Leaderboard {"\u{1F3C6}"}
          </h2>

          {/* Most disciplined */}
          <div className="mb-6 rounded-xl bg-white/70 p-5 text-center">
            <p className="mb-1 text-sm font-medium uppercase tracking-wide text-amber-600">
              Most Disciplined Spender This Month
            </p>
            <p className="text-2xl font-bold text-gray-900">
              {"\u{1F451}"} {leader.name} {"\u{1F451}"}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {formatCurrency(
                leader.monthlyAllowance -
                  (leader.name === partner1.name
                    ? partner1.spent
                    : partner2.spent)
              )}{" "}
              still in the bank
            </p>
          </div>

          {/* Monthly stats */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/70 p-4 text-center">
              <p className="text-sm text-gray-500">Spent More</p>
              <p className="text-lg font-bold text-gray-900">
                {partner1.spent > partner2.spent
                  ? partner1.name
                  : partner2.name}{" "}
                {"\u{1F4B8}"}
              </p>
              <p className="text-xs text-gray-400">
                {formatCurrency(Math.max(partner1.spent, partner2.spent))} total
              </p>
            </div>
            <div className="rounded-xl bg-white/70 p-4 text-center">
              <p className="text-sm text-gray-500">Saved More</p>
              <p className="text-lg font-bold text-gray-900">
                {remaining1 > remaining2 ? partner1.name : partner2.name}{" "}
                {"\u{1F4AA}"}
              </p>
              <p className="text-xs text-gray-400">
                {formatCurrency(Math.max(remaining1, remaining2))} remaining
              </p>
            </div>
          </div>

          {/* Streak */}
          <div className="rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 p-4 text-center">
            <p className="text-lg font-bold text-green-700">
              {"\u{1F525}"} 3 months in a row under allowance!
            </p>
            <p className="text-sm text-green-600">
              Both of you are crushing it. Keep up the great work!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
