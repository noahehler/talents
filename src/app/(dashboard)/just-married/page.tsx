"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// --- Confetti CSS Keyframes (injected via style tag) ---
const confettiStyles = `
@keyframes confetti-fall {
  0% {
    transform: translateY(-100vh) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

@keyframes confetti-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  50% { transform: translateX(10px); }
  75% { transform: translateX(-5px); }
}

@keyframes fade-in-up {
  0% {
    opacity: 0;
    transform: translateY(24px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scale-in {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.3); }
  50% { box-shadow: 0 0 40px rgba(236, 72, 153, 0.6); }
}

.confetti-piece {
  position: fixed;
  top: -10px;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  animation: confetti-fall linear forwards, confetti-shake 0.5s ease-in-out infinite;
  z-index: 50;
  pointer-events: none;
}

.fade-in-up {
  animation: fade-in-up 0.6s ease-out forwards;
  opacity: 0;
}

.scale-in {
  animation: scale-in 0.5s ease-out forwards;
  opacity: 0;
}

.pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}
`;

const CONFETTI_COLORS = [
  "#ec4899", "#f43f5e", "#a855f7", "#6366f1",
  "#f59e0b", "#10b981", "#06b6d4", "#f97316",
  "#eab308", "#d946ef",
];

const unlockedFeatures = [
  { icon: "\u2705", title: "Shared Dashboard", description: "See everything together in one place." },
  { icon: "\u2705", title: "Money Dates", description: "Weekly guided check-ins as a couple." },
  { icon: "\u2705", title: "Fun Money", description: "Personal spending allowances for each of you." },
  { icon: "\u2705", title: "Health Score", description: "Your real-time financial wellness score." },
  { icon: "\u2705", title: "Couples AI Agents", description: "Smart assistants watching out for you both." },
  { icon: "\u2705", title: "All Playbooks", description: "Every life-event guide, fully unlocked." },
];

function ConfettiPiece({ index }: { index: number }) {
  const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
  const left = Math.random() * 100;
  const delay = Math.random() * 3;
  const duration = 3 + Math.random() * 3;
  const size = 6 + Math.random() * 8;

  return (
    <div
      className="confetti-piece"
      style={{
        left: `${left}%`,
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        animationDuration: `${duration}s, 0.5s`,
        animationDelay: `${delay}s, ${delay}s`,
        borderRadius: Math.random() > 0.5 ? "50%" : "2px",
      }}
    />
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof unlockedFeatures)[number];
  index: number;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1200 + index * 300);
    return () => clearTimeout(timer);
  }, [index]);

  if (!visible) return <div className="h-20" />;

  return (
    <div
      className="fade-in-up flex items-center gap-4 rounded-xl border border-green-200 bg-white p-4 shadow-sm"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <span className="text-2xl">{feature.icon}</span>
      <div>
        <p className="font-semibold text-gray-900">{feature.title}</p>
        <p className="text-sm text-gray-500">{feature.description}</p>
      </div>
    </div>
  );
}

export default function JustMarriedPage() {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: confettiStyles }} />

      {/* Confetti */}
      {showConfetti &&
        Array.from({ length: 60 }).map((_, i) => (
          <ConfettiPiece key={i} index={i} />
        ))}

      <div className="mx-auto max-w-3xl px-6 py-12 text-center">
        {/* Hero */}
        <div className="scale-in mb-8">
          <span className="text-7xl sm:text-8xl block mb-4">&#x1F389;</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
            Congratulations!
          </h1>
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent mb-4">
            You&apos;re officially merged!
          </h2>
          <p className="text-lg text-gray-500 max-w-md mx-auto">
            Welcome to the full Talents experience. Your finances are now
            united. Let&apos;s build something amazing together.
          </p>
        </div>

        {/* Unlocked Features */}
        <div className="mb-10">
          <p
            className="fade-in-up text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4"
            style={{ animationDelay: "0.8s" }}
          >
            Here&apos;s what just unlocked
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {unlockedFeatures.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="fade-in-up"
          style={{ animationDelay: "3.5s" }}
        >
          <Link
            href="/dashboard"
            className="pulse-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 px-8 py-4 text-lg font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Go to Your Dashboard
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <p className="mt-6 text-sm text-gray-400">
            Your finances are now united. Let&apos;s build something amazing
            together.
          </p>
        </div>
      </div>
    </>
  );
}
