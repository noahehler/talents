"use client";

import { useState } from "react";

// --- Mock Data ---
const mockScore = 72;
const mockTrend = +5;
const mockHistory = [
  { month: "Oct", score: 58 },
  { month: "Nov", score: 62 },
  { month: "Dec", score: 65 },
  { month: "Jan", score: 67 },
  { month: "Feb", score: 67 },
  { month: "Mar", score: 72 },
];

const componentScores = [
  {
    name: "Emergency Fund",
    detail: "3.2 months of expenses covered",
    score: 64,
    icon: "🛡️",
  },
  {
    name: "Debt Health",
    detail: "Debt-to-income: 28%",
    score: 60,
    icon: "💳",
  },
  {
    name: "Savings Rate",
    detail: "Saving 18% of income",
    score: 78,
    icon: "💰",
  },
  {
    name: "Spending Stability",
    detail: "Consistent spending patterns",
    score: 80,
    icon: "📊",
  },
  {
    name: "Goal Progress",
    detail: "3 of 4 goals on track",
    score: 75,
    icon: "🎯",
  },
];

function getScoreColor(score: number): string {
  if (score <= 40) return "#ef4444";
  if (score <= 60) return "#f59e0b";
  if (score <= 80) return "#22c55e";
  return "#16a34a";
}

function getScoreLabel(score: number): string {
  if (score <= 40) return "Needs Attention";
  if (score <= 60) return "Good";
  if (score <= 80) return "Great";
  return "Excellent";
}

function ScoreRing({ score }: { score: number }) {
  const color = getScoreColor(score);
  const circumference = 2 * Math.PI * 54;
  const filled = (score / 100) * circumference;
  const gap = circumference - filled;

  return (
    <div className="relative flex items-center justify-center">
      <svg width="160" height="160" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
        />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${gap}`}
          strokeDashoffset={circumference * 0.25}
          style={{ transition: "stroke-dasharray 0.6s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold" style={{ color }}>
          {score}
        </span>
        <span className="text-sm font-medium text-gray-500">
          {getScoreLabel(score)}
        </span>
      </div>
    </div>
  );
}

function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="mt-2 h-2 w-full rounded-full bg-gray-200">
      <div
        className="h-2 rounded-full transition-all duration-500"
        style={{ width: `${score}%`, backgroundColor: color }}
      />
    </div>
  );
}

function TrendChart({
  history,
}: {
  history: { month: string; score: number }[];
}) {
  const maxScore = 100;
  return (
    <div className="flex items-end gap-3 justify-around h-48 px-2">
      {history.map((item) => {
        const heightPct = (item.score / maxScore) * 100;
        return (
          <div key={item.month} className="flex flex-col items-center gap-1 flex-1">
            <span className="text-xs font-semibold text-gray-600">
              {item.score}
            </span>
            <div className="w-full max-w-[40px] relative" style={{ height: "140px" }}>
              <div
                className="absolute bottom-0 w-full rounded-t-md transition-all duration-500"
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: getScoreColor(item.score),
                }}
              />
            </div>
            <span className="text-xs text-gray-500">{item.month}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function HealthScorePage() {
  const [score] = useState(mockScore);
  const [trend] = useState(mockTrend);
  const [history] = useState(mockHistory);

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Financial Health Score
        </h1>
        <p className="mt-1 text-gray-500">
          A snapshot of how you and your partner are doing together
        </p>
      </div>

      {/* Main Score */}
      <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm text-center">
        <div className="flex flex-col items-center gap-3">
          <ScoreRing score={score} />
          <div className="flex items-center gap-1 text-sm font-medium text-green-600">
            <span>&#8593;</span>
            <span>{trend} points from last month</span>
          </div>
          <p className="mt-1 text-gray-500 max-w-md">
            You&apos;re building something great together. Keep it up!
          </p>
        </div>
      </div>

      {/* Component Scores */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          Your Score Breakdown
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {componentScores.map((comp) => (
            <div
              key={comp.name}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{comp.icon}</span>
                <h3 className="font-semibold text-gray-800">{comp.name}</h3>
              </div>
              <p className="mt-1 text-sm text-gray-500">{comp.detail}</p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="font-medium" style={{ color: getScoreColor(comp.score) }}>
                  {comp.score}/100
                </span>
              </div>
              <ScoreBar score={comp.score} color={getScoreColor(comp.score)} />
            </div>
          ))}
        </div>
      </div>

      {/* Trend Chart */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          Your Journey Over Time
        </h2>
        <TrendChart history={history} />
      </div>

      {/* AI Insight */}
      <div className="rounded-2xl border border-amber-100 bg-amber-50 p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl">&#10024;</span>
          <div>
            <h2 className="text-lg font-semibold text-amber-900">
              Encouragement &amp; Insight
            </h2>
            <p className="mt-2 text-amber-800">
              You two are making wonderful progress! Your score has climbed
              steadily over the past six months, and your savings habits show
              real discipline. That&apos;s something to be proud of as a team.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-amber-800">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">&#9679;</span>
                <span>
                  <strong>Boost your emergency fund</strong> &mdash; You&apos;re
                  at 3.2 months. Aim for 4 months by setting aside an extra $150
                  each month. You&apos;re closer than you think!
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">&#9679;</span>
                <span>
                  <strong>Tackle one small debt</strong> &mdash; Paying off your
                  smallest balance could lower your debt-to-income ratio and
                  build momentum together.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">&#9679;</span>
                <span>
                  <strong>Celebrate your wins</strong> &mdash; Schedule a Money
                  Date this week to review your progress. You deserve to
                  acknowledge how far you&apos;ve come.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
