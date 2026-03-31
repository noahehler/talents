"use client";

import { useState } from "react";

// --- Types ---
interface PlaybookStep {
  label: string;
  completed: boolean;
}

interface Playbook {
  type: string;
  icon: string;
  title: string;
  description: string;
  totalSteps: number;
  steps?: PlaybookStep[];
  completedSteps?: number;
  started?: boolean;
}

// --- Mock Data ---
const engagedSteps: PlaybookStep[] = [
  { label: "Have an honest conversation about your current debts", completed: false },
  { label: "Share your credit scores with each other", completed: false },
  { label: "Discuss your money styles (saver vs spender)", completed: false },
  { label: "Decide: joint accounts, separate, or both?", completed: false },
  { label: "Create a wedding budget together", completed: false },
  { label: "Set up a joint savings account for the wedding", completed: false },
  { label: "Start tracking your individual spending", completed: false },
  { label: "Discuss financial goals for your first year of marriage", completed: false },
  { label: "Review each other's subscriptions and recurring bills", completed: false },
  { label: "Talk about how you'll handle gifts and giving", completed: false },
  { label: "Decide on a Fun Money allowance for each of you", completed: false },
  { label: "Plan your first month's budget as a married couple", completed: false },
  { label: "Update insurance plans and beneficiaries", completed: false },
  { label: "Discuss expectations about lifestyle spending", completed: false },
  { label: 'Celebrate — you\'re financially ready for "I do!"', completed: false },
];

const newlywedSteps: PlaybookStep[] = [
  { label: "Combine or organize your bank accounts", completed: true },
  { label: "Set up a shared budget", completed: true },
  { label: "Discuss financial goals together", completed: true },
  { label: "Build a 1-month emergency fund", completed: false },
  {
    label: "Review and update insurance (health, auto, renters/home)",
    completed: false,
  },
  { label: "Update beneficiaries on all accounts", completed: false },
  { label: "Create a will or estate plan", completed: false },
  { label: "Set up fun money allowances", completed: false },
  { label: "Schedule your first Money Date", completed: false },
  { label: "Review subscriptions together", completed: false },
  { label: "Set a savings goal for something exciting", completed: false },
  { label: "Celebrate your progress!", completed: false },
];

const allPlaybooks: Playbook[] = [
  {
    type: "engaged",
    icon: "\uD83D\uDC8D",
    title: "Getting Ready to Merge",
    description: "Financial prep for your upcoming marriage",
    totalSteps: 15,
    steps: engagedSteps,
    completedSteps: 0,
    started: true,
  },
  {
    type: "newlywed",
    icon: "\uD83D\uDC92",
    title: "Newlywed Finance Setup",
    description: "Build your financial foundation together",
    totalSteps: 12,
    steps: newlywedSteps,
    completedSteps: 3,
    started: true,
  },
  {
    type: "first-home",
    icon: "\uD83C\uDFE0",
    title: "Buying Your First Home",
    description: "From saving to closing day",
    totalSteps: 15,
    started: false,
  },
  {
    type: "growing-family",
    icon: "\uD83D\uDC76",
    title: "Growing Your Family",
    description: "Prepare financially for a new baby",
    totalSteps: 14,
    started: false,
  },
  {
    type: "career-change",
    icon: "\uD83D\uDCBC",
    title: "Career Change",
    description: "Navigate an income transition together",
    totalSteps: 10,
    started: false,
  },
  {
    type: "debt-free",
    icon: "\uD83C\uDFE6",
    title: "Becoming Debt-Free",
    description: "Your roadmap to financial freedom",
    totalSteps: 12,
    started: false,
  },
  {
    type: "retirement",
    icon: "\uD83C\uDF05",
    title: "Retirement Planning",
    description: "Secure your future together",
    totalSteps: 11,
    started: false,
  },
];

function getMilestoneMessage(completed: number, total: number): string | null {
  const pct = (completed / total) * 100;
  if (pct >= 100)
    return "You did it! What an incredible milestone for your family. Time to celebrate together!";
  if (pct >= 75)
    return "Almost there! You two are showing amazing commitment. The finish line is in sight!";
  if (pct >= 50)
    return "Halfway there! Your faithfulness in managing this together is inspiring. Keep going!";
  if (pct >= 25)
    return "Great start! You've built real momentum together. Every step forward matters.";
  return null;
}

function ProgressBar({
  completed,
  total,
}: {
  completed: number;
  total: number;
}) {
  const pct = Math.round((completed / total) * 100);
  return (
    <div>
      <div className="flex items-center justify-between text-sm text-gray-500 mb-1">
        <span>
          {completed} of {total} steps
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-gray-200">
        <div
          className="h-2.5 rounded-full bg-green-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function PlaybookCard({
  playbook,
  onSelect,
  isActive,
}: {
  playbook: Playbook;
  onSelect: () => void;
  isActive: boolean;
}) {
  const completed = playbook.completedSteps ?? 0;
  return (
    <div
      className={`rounded-xl border bg-white p-5 shadow-sm transition-all ${
        isActive
          ? "border-green-300 ring-2 ring-green-100"
          : "border-gray-100 hover:border-gray-200 hover:shadow-md"
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="text-3xl">{playbook.icon}</span>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{playbook.title}</h3>
          <p className="mt-0.5 text-sm text-gray-500">
            {playbook.description}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            {playbook.totalSteps} steps
          </p>
        </div>
      </div>

      {playbook.started && (
        <div className="mt-4">
          <ProgressBar completed={completed} total={playbook.totalSteps} />
        </div>
      )}

      <button
        onClick={onSelect}
        className={`mt-4 w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
          playbook.started
            ? "bg-green-50 text-green-700 hover:bg-green-100"
            : "bg-gray-50 text-gray-700 hover:bg-gray-100"
        }`}
      >
        {playbook.started
          ? `Continue (${completed}/${playbook.totalSteps})`
          : "Start"}
      </button>
    </div>
  );
}

function ExpandedPlaybook({
  playbook,
  steps,
  onToggleStep,
  onClose,
}: {
  playbook: Playbook;
  steps: PlaybookStep[];
  onToggleStep: (index: number) => void;
  onClose: () => void;
}) {
  const completed = steps.filter((s) => s.completed).length;
  const milestone = getMilestoneMessage(completed, playbook.totalSteps);
  const nextStepIndex = steps.findIndex((s) => !s.completed);

  return (
    <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{playbook.icon}</span>
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {playbook.title}
            </h2>
            <p className="text-sm text-gray-500">{playbook.description}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          aria-label="Close playbook"
        >
          &#10005;
        </button>
      </div>

      <ProgressBar completed={completed} total={playbook.totalSteps} />

      {milestone && (
        <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-4">
          <p className="text-sm text-amber-800">
            <span className="mr-1">&#10024;</span>
            {milestone}
          </p>
        </div>
      )}

      <div className="mt-6 space-y-1">
        {steps.map((step, i) => {
          const isCurrent = i === nextStepIndex;
          return (
            <div
              key={i}
              className={`flex items-start gap-3 rounded-lg p-3 transition-colors ${
                isCurrent
                  ? "bg-green-50 border border-green-200"
                  : step.completed
                    ? "opacity-70"
                    : ""
              }`}
            >
              <button
                onClick={() => onToggleStep(i)}
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                  step.completed
                    ? "border-green-500 bg-green-500 text-white"
                    : "border-gray-300 bg-white hover:border-green-400"
                }`}
                aria-label={
                  step.completed
                    ? `Mark "${step.label}" incomplete`
                    : `Mark "${step.label}" complete`
                }
              >
                {step.completed && (
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
              <div className="flex-1">
                <span
                  className={`text-sm ${
                    step.completed
                      ? "text-gray-400 line-through"
                      : isCurrent
                        ? "font-semibold text-green-800"
                        : "text-gray-700"
                  }`}
                >
                  {step.label}
                </span>
                {isCurrent && (
                  <p className="mt-1 text-xs text-green-600">
                    This is your next step &mdash; you&apos;ve got this!
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function PlaybooksPage() {
  const [activePlaybook, setActivePlaybook] = useState<string | null>(
    "engaged"
  );
  const [steps, setSteps] = useState<PlaybookStep[]>([...engagedSteps]);

  const handleToggleStep = (index: number) => {
    setSteps((prev) =>
      prev.map((s, i) =>
        i === index ? { ...s, completed: !s.completed } : s
      )
    );
  };

  const activeData = allPlaybooks.find((p) => p.type === activePlaybook);

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Life Event Playbooks
        </h1>
        <p className="mt-1 text-gray-500">
          Step-by-step financial guides for life&apos;s biggest moments &mdash;
          walk through them together
        </p>
      </div>

      {/* Expanded Playbook */}
      {activePlaybook && activeData?.steps && (
        <ExpandedPlaybook
          playbook={activeData}
          steps={steps}
          onToggleStep={handleToggleStep}
          onClose={() => setActivePlaybook(null)}
        />
      )}

      {/* Playbook Grid */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          {activePlaybook ? "All Playbooks" : "Choose a Playbook"}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allPlaybooks.map((pb) => (
            <PlaybookCard
              key={pb.type}
              playbook={pb}
              isActive={pb.type === activePlaybook}
              onSelect={() =>
                setActivePlaybook(
                  pb.type === activePlaybook ? null : pb.type
                )
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
