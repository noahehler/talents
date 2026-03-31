import Link from "next/link";

const features = [
  {
    icon: "📊",
    title: "Shared Dashboard",
    description:
      "One unified view of your finances. See your income, spending, and where every dollar goes — together as one.",
  },
  {
    icon: "🤖",
    title: "AI-Powered Agents",
    description:
      "Smart agents watch over your finances 24/7. Get gentle nudges and insights before small things become big things.",
  },
  {
    icon: "🏦",
    title: "Automatic Bank Sync",
    description:
      "Securely connect all your accounts through Plaid. Transactions flow in automatically — no manual entry needed.",
  },
  {
    icon: "🎯",
    title: "Goals with Milestones",
    description:
      "Save for vacations, emergencies, or that dream home. Celebrate milestones together as you hit 25%, 50%, 75%, and 100%.",
  },
  {
    icon: "💑",
    title: "Weekly Money Dates",
    description:
      "A guided 10-minute ritual that transforms how you talk about money. Review, celebrate, and plan — as a team.",
  },
  {
    icon: "✨",
    title: "Fun Money",
    description:
      "Personal spending allowances with friendly competition. See who's more disciplined this month — no guilt, just fun.",
  },
  {
    icon: "💚",
    title: "Financial Health Score",
    description:
      "One number that shows your household's financial health. Track your progress over time and celebrate the trend.",
  },
  {
    icon: "📖",
    title: "Life Playbooks",
    description:
      "Step-by-step guides for life's biggest moments — newlyweds, first home, growing your family, becoming debt-free.",
  },
  {
    icon: "🔔",
    title: "Smart Alerts",
    description:
      "Unusual spending? Bill spike? Goal falling behind? Get real-time alerts so nothing catches you off guard.",
  },
  {
    icon: "📈",
    title: "Stay On Track",
    description:
      "No rigid budgets required. See how your spending compares to your own patterns and know where you stand at a glance.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-[var(--primary)]">
            Talents
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--primary-hover)]"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-28 text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50/80 to-transparent" />
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-600 uppercase">
            Built for couples, powered by AI
          </div>
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-6xl">
            Finally, a budget app{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              built for two.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-muted)]">
            AI-powered alerts, shared dashboards, and dead-simple tools
            that actually bring you closer — not just financially, but as a
            team.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-xl bg-[var(--primary)] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-[var(--primary-hover)] hover:shadow-indigo-500/40"
            >
              Start Free — No Card Required
            </Link>
            <Link
              href="#features"
              className="rounded-xl border border-[var(--border)] px-8 py-3.5 text-base font-semibold text-[var(--text)] transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y border-[var(--border)] bg-white px-6 py-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-6 text-center sm:flex-row sm:gap-12">
          <div>
            <div className="text-2xl font-bold text-[var(--text)]">10 min</div>
            <div className="text-sm text-[var(--text-muted)]">Weekly Money Date</div>
          </div>
          <div className="hidden h-8 w-px bg-[var(--border)] sm:block" />
          <div>
            <div className="text-2xl font-bold text-[var(--text)]">7</div>
            <div className="text-sm text-[var(--text-muted)]">AI Agents watching your back</div>
          </div>
          <div className="hidden h-8 w-px bg-[var(--border)] sm:block" />
          <div>
            <div className="text-2xl font-bold text-[var(--text)]">0</div>
            <div className="text-sm text-[var(--text-muted)]">Spreadsheets required</div>
          </div>
          <div className="hidden h-8 w-px bg-[var(--border)] sm:block" />
          <div>
            <div className="text-2xl font-bold text-[var(--text)]">100%</div>
            <div className="text-sm text-[var(--text-muted)]">Together</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to manage money as one
            </h2>
            <p className="mt-4 text-lg text-[var(--text-muted)]">
              No spreadsheets. No awkward conversations. Just clarity, wisdom, and teamwork.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-[var(--border)] bg-white p-7 transition hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5"
              >
                <div className="mb-4 text-3xl">{f.icon}</div>
                <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Money Dates Work */}
      <section className="border-t border-[var(--border)] bg-gradient-to-b from-amber-50/50 to-white px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <div className="mb-4 text-4xl">💑</div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              The Money Date: Your New Weekly Ritual
            </h2>
            <p className="mt-4 text-lg text-[var(--text-muted)]">
              10 minutes that will transform how you and your spouse talk about money.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "1", title: "Check In", desc: "How are you both feeling about money this week?", icon: "😊" },
              { step: "2", title: "Review", desc: "AI highlights what matters — no digging through numbers.", icon: "📋" },
              { step: "3", title: "Talk", desc: "Discuss the AI-generated talking points together.", icon: "💬" },
              { step: "4", title: "Decide", desc: "Make any adjustments as a team. Or just celebrate!", icon: "🎉" },
            ].map((s) => (
              <div key={s.step} className="rounded-xl border border-amber-200 bg-white p-6 text-center">
                <div className="mb-3 text-3xl">{s.icon}</div>
                <div className="mb-1 text-xs font-semibold text-amber-600 uppercase">Step {s.step}</div>
                <h3 className="mb-2 text-base font-semibold">{s.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-t border-[var(--border)] bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-[var(--text-muted)]">
              Start free. Upgrade when you&apos;re ready to unlock the full experience.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {/* Free */}
            <div className="flex flex-col rounded-2xl border border-[var(--border)] p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold">Free</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">$0</span>
                  <span className="text-[var(--text-muted)]">/month</span>
                </div>
              </div>
              <ul className="mb-8 flex-1 space-y-3 text-sm text-[var(--text-muted)]">
                {[
                  "Shared dashboard for 2",
                  "Manual transaction entry",
                  "3 budget categories",
                  "1 savings goal",
                  "Weekly Money Date",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-[var(--success)]">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block rounded-xl border border-[var(--border)] py-3 text-center text-sm font-semibold transition hover:border-indigo-300 hover:bg-indigo-50"
              >
                Get Started Free
              </Link>
            </div>

            {/* Pro */}
            <div className="relative flex flex-col rounded-2xl border-2 border-indigo-500 p-8 shadow-lg shadow-indigo-500/10">
              <div className="absolute -top-3.5 right-6 rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold text-white">
                Most Popular
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold">Pro</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">$9.99</span>
                  <span className="text-[var(--text-muted)]">/month</span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">or $79.99/year (save $40)</p>
              </div>
              <ul className="mb-8 flex-1 space-y-3 text-sm text-[var(--text-muted)]">
                {[
                  "Everything in Free",
                  "Automatic bank sync via Plaid",
                  "Unlimited budgets & goals",
                  "All 7 AI-powered agents",
                  "Fun Money allowances",
                  "Financial Health Score",
                  "Life Event Playbooks",
                  "On Track spending insights",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-[var(--success)]">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block rounded-xl bg-[var(--primary)] py-3 text-center text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
              >
                Start 14-Day Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-2xl rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 px-8 py-16 text-center text-white shadow-xl">
          <h2 className="text-3xl font-bold">
            Ready to manage money better, together?
          </h2>
          <p className="mt-4 text-indigo-100">
            Join couples who stopped stressing about money and started building
            their future — side by side.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Create Your Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] px-6 py-10 text-center text-sm text-[var(--text-muted)]">
        &copy; {new Date().getFullYear()} Talents. All rights reserved.
      </footer>
    </div>
  );
}
