import Link from "next/link";

const features = [
  {
    icon: "💡",
    title: "Gentle Spending Insights",
    description:
      "No rigid budgets. See how your spending compares to your own patterns and get friendly nudges when something looks off.",
  },
  {
    icon: "🤖",
    title: "AI That Watches Your Back",
    description:
      "Smart agents quietly monitor your finances 24/7. You'll only hear from them when it actually matters.",
  },
  {
    icon: "💑",
    title: "Weekly Money Dates",
    description:
      "A guided 10-minute ritual that makes talking about money feel easy. Review, celebrate, and plan — as a team.",
  },
  {
    icon: "🎯",
    title: "Goals You'll Actually Hit",
    description:
      "Track savings goals with milestone celebrations. Watch your progress together and stay motivated.",
  },
  {
    icon: "🏦",
    title: "Automatic Bank Sync",
    description:
      "Connect your accounts securely through Plaid. Everything flows in — zero manual entry.",
  },
  {
    icon: "💚",
    title: "Financial Health Score",
    description:
      "One clear number showing how you're doing overall. Watch it trend upward month after month.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white shadow-md shadow-indigo-500/20">
              T
            </div>
            <span className="text-lg font-bold text-[var(--text)]">Talents</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-xl bg-[var(--text)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-20 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm shadow-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-[10px]">
              ✓
            </span>
            <span className="font-medium text-[var(--text-muted)]">Built for couples, powered by AI</span>
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl">
            Your money,{" "}
            <span className="gradient-text">guided together.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-[var(--text-muted)]">
            Not another budget app. Talents uses AI to gently guide you and your
            partner toward your financial goals — no spreadsheets, no stress.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-2xl bg-[var(--primary)] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-[var(--primary-hover)] hover:shadow-indigo-500/40 hover:-translate-y-0.5"
            >
              Start Free — No Card Required
            </Link>
            <Link
              href="#how-it-works"
              className="rounded-2xl border border-[var(--border)] bg-white px-8 py-4 text-base font-semibold text-[var(--text)] shadow-sm transition hover:border-[var(--border-hover)] hover:shadow-md"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-6 py-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-8 rounded-3xl bg-white p-10 shadow-sm sm:flex-row sm:gap-16">
          {[
            { value: "10 min", label: "Weekly check-in" },
            { value: "7", label: "AI agents on watch" },
            { value: "Zero", label: "Rigid budgets" },
            { value: "100%", label: "Together" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-[var(--text)]">{stat.value}</div>
              <div className="mt-1 text-sm text-[var(--text-muted)]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              How Talents guides you
            </h2>
            <p className="mt-4 text-lg text-[var(--text-muted)]">
              No micromanaging. Just gentle, intelligent guidance that keeps you both on the same page.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Connect & relax",
                desc: "Link your accounts securely. Talents automatically tracks everything — you just live your life.",
                gradient: "from-indigo-50 to-purple-50",
                borderColor: "border-indigo-100",
              },
              {
                step: "02",
                title: "Get smart nudges",
                desc: "AI notices patterns and gives you friendly insights. Spending up somewhere? It'll ask — not lecture.",
                gradient: "from-emerald-50 to-teal-50",
                borderColor: "border-emerald-100",
              },
              {
                step: "03",
                title: "Grow together",
                desc: "Weekly Money Dates, goal tracking, and a health score that trends upward. Watch your future take shape.",
                gradient: "from-amber-50 to-orange-50",
                borderColor: "border-amber-100",
              },
            ].map((item) => (
              <div
                key={item.step}
                className={`rounded-3xl border ${item.borderColor} bg-gradient-to-br ${item.gradient} p-8`}
              >
                <div className="mb-4 text-sm font-bold text-[var(--text-muted)]">{item.step}</div>
                <h3 className="mb-2 text-xl font-bold text-[var(--text)]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Everything you need, nothing you don&apos;t
            </h2>
            <p className="mt-4 text-lg text-[var(--text-muted)]">
              Simple tools that actually bring you closer.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-[var(--border)] bg-white p-7 shadow-sm transition hover:border-indigo-200 hover:shadow-md hover:-translate-y-1"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 text-2xl group-hover:bg-indigo-50">
                  {f.icon}
                </div>
                <h3 className="mb-2 text-base font-semibold text-[var(--text)]">{f.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Money Date Section */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-sm">
            <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 px-8 py-12 text-center sm:px-12">
              <span className="text-4xl">💑</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text)]">
                The Money Date
              </h2>
              <p className="mt-3 text-base text-[var(--text-muted)]">
                10 minutes that will transform how you talk about money together.
              </p>
            </div>
            <div className="grid gap-0 divide-y sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {[
                { emoji: "😊", title: "Check in", desc: "How are you feeling?" },
                { emoji: "📋", title: "Review", desc: "AI highlights what matters" },
                { emoji: "💬", title: "Talk", desc: "Discuss together" },
                { emoji: "🎉", title: "Celebrate", desc: "Acknowledge your wins" },
              ].map((s, i) => (
                <div key={i} className="p-6 text-center">
                  <span className="text-2xl">{s.emoji}</span>
                  <p className="mt-2 text-sm font-semibold text-[var(--text)]">{s.title}</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Simple pricing
            </h2>
            <p className="mt-4 text-lg text-[var(--text-muted)]">
              Start free. Upgrade when you&apos;re ready.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Free */}
            <div className="flex flex-col rounded-3xl border border-[var(--border)] bg-white p-8 shadow-sm">
              <div className="mb-6">
                <h3 className="text-base font-semibold text-[var(--text)]">Free</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[var(--text)]">$0</span>
                  <span className="text-[var(--text-muted)]">/month</span>
                </div>
              </div>
              <ul className="mb-8 flex-1 space-y-3 text-sm text-[var(--text-muted)]">
                {[
                  "Shared dashboard",
                  "Manual transaction entry",
                  "3 spending categories",
                  "1 savings goal",
                  "Weekly Money Date",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-emerald-500">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block rounded-2xl border border-[var(--border)] py-3.5 text-center text-sm font-semibold text-[var(--text)] transition hover:border-[var(--border-hover)] hover:bg-gray-50"
              >
                Get Started Free
              </Link>
            </div>

            {/* Pro */}
            <div className="relative flex flex-col rounded-3xl border-2 border-[var(--primary)] bg-white p-8 shadow-lg shadow-indigo-500/10">
              <div className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-1.5 text-xs font-semibold text-white shadow-md">
                Recommended
              </div>
              <div className="mb-6">
                <h3 className="text-base font-semibold text-[var(--text)]">Pro</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[var(--text)]">$9.99</span>
                  <span className="text-[var(--text-muted)]">/month</span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">or $79.99/year (save $40)</p>
              </div>
              <ul className="mb-8 flex-1 space-y-3 text-sm text-[var(--text-muted)]">
                {[
                  "Everything in Free",
                  "Automatic bank sync",
                  "Unlimited goals & insights",
                  "All 7 AI agents",
                  "Financial Health Score",
                  "Life Event Playbooks",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-emerald-500">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block rounded-2xl bg-[var(--primary)] py-3.5 text-center text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:bg-[var(--primary-hover)]"
              >
                Start 14-Day Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-600 px-8 py-16 text-center text-white shadow-xl shadow-indigo-500/20">
          <h2 className="text-3xl font-bold">
            Ready to feel confident about money?
          </h2>
          <p className="mt-4 text-indigo-100">
            Join couples who stopped worrying and started building their future — together.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-block rounded-2xl bg-white px-8 py-4 text-base font-semibold text-indigo-600 shadow-lg transition hover:bg-indigo-50 hover:-translate-y-0.5"
          >
            Create Your Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 text-center text-sm text-[var(--text-muted)]">
        &copy; {new Date().getFullYear()} Talents. All rights reserved.
      </footer>
    </div>
  );
}
