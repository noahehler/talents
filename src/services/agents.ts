import prisma from "@/lib/prisma";
import { generateInsight } from "@/lib/claude";
import { AgentType, type AlertSeverity } from "@/types";

interface AgentAlert {
  agentType: AgentType;
  severity: AlertSeverity;
  title: string;
  message: string;
}

type AgentFn = (householdId: string) => Promise<AgentAlert[]>;

function daysAgo(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

// ─── Spending Anomaly Agent ────────────────────────────────────
// Compares this week's spending by category to 3-month weekly average.
// Flags categories where spending is >50% above average.

const spendingAnomaly: AgentFn = async (householdId) => {
  const alerts: AgentAlert[] = [];
  const recentWeekStart = daysAgo(7);
  const threeMonthsAgo = daysAgo(90);

  const recentTransactions = await prisma.transaction.findMany({
    where: {
      householdId,
      date: { gte: recentWeekStart },
      amount: { lt: 0 },
    },
    select: { category: true, amount: true },
  });

  const historicalTransactions = await prisma.transaction.findMany({
    where: {
      householdId,
      date: { gte: threeMonthsAgo, lt: recentWeekStart },
      amount: { lt: 0 },
    },
    select: { category: true, amount: true },
  });

  const recentByCategory: Record<string, number> = {};
  for (const tx of recentTransactions) {
    const cat = tx.category ?? "Other";
    recentByCategory[cat] = (recentByCategory[cat] ?? 0) + Math.abs(tx.amount);
  }

  const historicalWeeks = Math.max(
    1,
    Math.floor(
      (recentWeekStart.getTime() - threeMonthsAgo.getTime()) /
        (7 * 24 * 60 * 60 * 1000)
    )
  );

  const avgByCategory: Record<string, number> = {};
  for (const tx of historicalTransactions) {
    const cat = tx.category ?? "Other";
    avgByCategory[cat] =
      (avgByCategory[cat] ?? 0) + Math.abs(tx.amount) / historicalWeeks;
  }

  const flaggedCategories: {
    category: string;
    recent: number;
    average: number;
  }[] = [];

  for (const [category, recentAmount] of Object.entries(recentByCategory)) {
    const average = avgByCategory[category] ?? 0;
    if (average > 0 && recentAmount > average * 1.5) {
      flaggedCategories.push({ category, recent: recentAmount, average });
    }
  }

  if (flaggedCategories.length > 0) {
    const insight = await generateInsight(
      "You're a warm, encouraging financial advisor for a married couple who manage their money together.Summarize these spending anomalies for them. Be concise and actionable, but never judgmental. Use 'you two' or 'y\'all'. Frame increases as something to be aware of, not a failure. End with encouragement. Keep it warm and encouraging.",
      { flaggedCategories }
    );

    const severity: AlertSeverity = flaggedCategories.some(
      (c) => c.recent > c.average * 2
    )
      ? "urgent"
      : "warning";

    alerts.push({
      agentType: AgentType.SpendingAnomaly,
      severity,
      title: `Spending spike in ${flaggedCategories.length} ${flaggedCategories.length === 1 ? "category" : "categories"}`,
      message: insight,
    });
  }

  return alerts;
};

// ─── Bill Watcher Agent ────────────────────────────────────────
// Compares recurring bills month-over-month, flags >20% increases.

const billWatcher: AgentFn = async (householdId) => {
  const alerts: AgentAlert[] = [];

  const thisMonth = new Date();
  thisMonth.setDate(1);
  thisMonth.setHours(0, 0, 0, 0);

  const lastMonth = new Date(thisMonth);
  lastMonth.setMonth(lastMonth.getMonth() - 1);

  const twoMonthsAgo = new Date(lastMonth);
  twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 1);

  const currentBills = await prisma.transaction.findMany({
    where: {
      householdId,
      category: "Bills",
      date: { gte: lastMonth, lt: thisMonth },
    },
    select: { merchantName: true, amount: true },
  });

  const previousBills = await prisma.transaction.findMany({
    where: {
      householdId,
      category: "Bills",
      date: { gte: twoMonthsAgo, lt: lastMonth },
    },
    select: { merchantName: true, amount: true },
  });

  const currentByMerchant: Record<string, number> = {};
  for (const bill of currentBills) {
    const name = bill.merchantName ?? "Unknown";
    currentByMerchant[name] =
      (currentByMerchant[name] ?? 0) + Math.abs(bill.amount);
  }

  const previousByMerchant: Record<string, number> = {};
  for (const bill of previousBills) {
    const name = bill.merchantName ?? "Unknown";
    previousByMerchant[name] =
      (previousByMerchant[name] ?? 0) + Math.abs(bill.amount);
  }

  const increases: {
    merchant: string;
    current: number;
    previous: number;
  }[] = [];

  for (const [merchant, current] of Object.entries(currentByMerchant)) {
    const previous = previousByMerchant[merchant];
    if (previous && current > previous * 1.2) {
      increases.push({ merchant, current, previous });
    }
  }

  if (increases.length > 0) {
    const insight = await generateInsight(
      "You're a warm, encouraging financial advisor for a married couple. Let them know about these bill increases — be specific about amounts but frame it as an opportunity to review together. Maybe the provider raised rates, maybe there's a better option out there. You two are a team! Keep it warm and encouraging.",
      { increases }
    );

    alerts.push({
      agentType: AgentType.BillWatcher,
      severity: "warning",
      title: `${increases.length} ${increases.length === 1 ? "bill" : "bills"} increased this month`,
      message: insight,
    });
  }

  return alerts;
};

// ─── Subscription Audit Agent ──────────────────────────────────
// Finds recurring charges over 6 months, identifies potential subscriptions.

const subscriptionAudit: AgentFn = async (householdId) => {
  const alerts: AgentAlert[] = [];
  const sixMonthsAgo = daysAgo(180);

  const transactions = await prisma.transaction.findMany({
    where: {
      householdId,
      date: { gte: sixMonthsAgo },
      amount: { lt: 0 },
    },
    select: { merchantName: true, amount: true, date: true },
    orderBy: { date: "asc" },
  });

  const merchantOccurrences: Record<
    string,
    { amounts: number[]; dates: Date[] }
  > = {};

  for (const tx of transactions) {
    const name = tx.merchantName ?? "Unknown";
    if (!merchantOccurrences[name]) {
      merchantOccurrences[name] = { amounts: [], dates: [] };
    }
    merchantOccurrences[name].amounts.push(Math.abs(tx.amount));
    merchantOccurrences[name].dates.push(tx.date);
  }

  const recurring: {
    merchant: string;
    monthlyAmount: number;
    occurrences: number;
  }[] = [];

  for (const [merchant, data] of Object.entries(merchantOccurrences)) {
    if (data.amounts.length < 3) continue;
    // Consistent amount suggests subscription
    const amountsSet = new Set(data.amounts.map((a) => a.toFixed(2)));
    if (amountsSet.size > 2) continue;

    const avgAmount =
      data.amounts.reduce((sum, a) => sum + a, 0) / data.amounts.length;
    recurring.push({
      merchant,
      monthlyAmount: avgAmount,
      occurrences: data.amounts.length,
    });
  }

  if (recurring.length > 0) {
    const totalMonthly = recurring.reduce(
      (sum, s) => sum + s.monthlyAmount,
      0
    );

    const insight = await generateInsight(
      "You're a warm, encouraging financial advisor for a married couple who manage their money together.Review these recurring subscriptions together with them. Highlight the total monthly cost and gently suggest which ones might be worth a second look. No guilt — just awareness. Maybe some of these are blessings worth keeping! Keep it warm and encouraging.",
      { subscriptions: recurring, totalMonthly }
    );

    alerts.push({
      agentType: AgentType.SubscriptionAudit,
      severity: "info",
      title: `Found ${recurring.length} recurring subscriptions ($${totalMonthly.toFixed(2)}/mo)`,
      message: insight,
    });
  }

  return alerts;
};

// ─── Goal Pacer Agent ──────────────────────────────────────────
// Checks savings goals against deadlines, flags ones falling behind.

const goalPacer: AgentFn = async (householdId) => {
  const alerts: AgentAlert[] = [];

  const goals = await prisma.goal.findMany({
    where: { householdId, isCompleted: false },
  });

  const offTrackGoals: {
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: Date;
    requiredMonthlyRate: number;
    currentMonthlyRate: number;
  }[] = [];

  const now = new Date();

  for (const goal of goals) {
    if (!goal.deadline) continue;

    const remaining = goal.targetAmount - goal.currentAmount;
    if (remaining <= 0) continue;

    const monthsLeft = Math.max(
      1,
      (goal.deadline.getTime() - now.getTime()) / (30 * 24 * 60 * 60 * 1000)
    );

    const requiredMonthlyRate = remaining / monthsLeft;

    const goalAge = Math.max(
      1,
      (now.getTime() - goal.createdAt.getTime()) / (30 * 24 * 60 * 60 * 1000)
    );
    const currentMonthlyRate = goal.currentAmount / goalAge;

    if (currentMonthlyRate < requiredMonthlyRate * 0.8) {
      offTrackGoals.push({
        name: goal.name,
        targetAmount: goal.targetAmount,
        currentAmount: goal.currentAmount,
        deadline: goal.deadline,
        requiredMonthlyRate,
        currentMonthlyRate,
      });
    }
  }

  if (offTrackGoals.length > 0) {
    const insight = await generateInsight(
      "You're a warm, encouraging financial advisor for a married couple working toward their dreams together. Some of their goals are falling behind pace — let them know honestly but with deep encouragement. Remind them that progress isn't always linear, and suggest small adjustments they can make as a team. Every little bit counts! Keep it warm and encouraging.",
      { offTrackGoals }
    );

    alerts.push({
      agentType: AgentType.GoalPacer,
      severity: "warning",
      title: `${offTrackGoals.length} ${offTrackGoals.length === 1 ? "goal is" : "goals are"} falling behind`,
      message: insight,
    });
  }

  return alerts;
};

// ─── Cashflow Forecast Agent ───────────────────────────────────
// Projects balance using recent income/bills patterns.

const cashflowForecast: AgentFn = async (householdId) => {
  const alerts: AgentAlert[] = [];
  const thirtyDaysAgo = daysAgo(30);

  const recentIncome = await prisma.transaction.findMany({
    where: {
      householdId,
      amount: { gt: 0 },
      date: { gte: thirtyDaysAgo },
    },
    select: { amount: true, merchantName: true },
  });

  const recentBills = await prisma.transaction.findMany({
    where: {
      householdId,
      category: "Bills",
      date: { gte: thirtyDaysAgo },
    },
    select: { amount: true, merchantName: true },
  });

  const accounts = await prisma.linkedAccount.findMany({
    where: { householdId, isActive: true },
    select: { currentBalance: true },
  });

  const totalBalance = accounts.reduce((sum, a) => sum + a.currentBalance, 0);
  const expectedIncome = recentIncome.reduce((sum, tx) => sum + tx.amount, 0);
  const expectedBills = recentBills.reduce(
    (sum, tx) => sum + Math.abs(tx.amount),
    0
  );

  const projectedBalance = totalBalance + expectedIncome - expectedBills;

  if (projectedBalance < expectedBills * 0.5) {
    const insight = await generateInsight(
      "You're a warm, encouraging financial advisor for a married couple. Give them a heads up about a potentially tight cash flow period coming up. Be specific about the numbers so they can plan together, and suggest practical actions they can take as a team. This isn't a crisis — it's an opportunity to be intentional. You two have got this! Keep it warm and encouraging.",
      {
        currentBalance: totalBalance,
        expectedIncome,
        expectedBills,
        projectedBalance,
        upcomingBills: recentBills.map((b) => ({
          merchant: b.merchantName,
          amount: Math.abs(b.amount),
        })),
      }
    );

    const severity: AlertSeverity = projectedBalance < 0 ? "urgent" : "warning";

    alerts.push({
      agentType: AgentType.CashflowForecast,
      severity,
      title: "Tight cash flow period ahead",
      message: insight,
    });
  }

  return alerts;
};

// ─── Couples Sync Agent ────────────────────────────────────────
// Finds categories where both partners are spending heavily.

const couplesSync: AgentFn = async (householdId) => {
  const alerts: AgentAlert[] = [];
  const thirtyDaysAgo = daysAgo(30);

  const household = await prisma.household.findUnique({
    where: { id: householdId },
    include: { members: true },
  });

  if (!household || household.members.length < 2) return alerts;

  const memberSpending: Record<
    string,
    { name: string; byCategory: Record<string, number> }
  > = {};

  for (const member of household.members) {
    const transactions = await prisma.transaction.findMany({
      where: {
        householdId,
        userId: member.id,
        amount: { lt: 0 },
        date: { gte: thirtyDaysAgo },
      },
      select: { category: true, amount: true },
    });

    const byCategory: Record<string, number> = {};
    for (const tx of transactions) {
      const cat = tx.category ?? "Other";
      byCategory[cat] = (byCategory[cat] ?? 0) + Math.abs(tx.amount);
    }

    memberSpending[member.id] = { name: member.name, byCategory };
  }

  const memberIds = Object.keys(memberSpending);
  if (memberIds.length < 2) return alerts;

  const [partner1, partner2] = memberIds;
  const spending1 = memberSpending[partner1].byCategory;
  const spending2 = memberSpending[partner2].byCategory;

  const overlappingHighSpend: {
    category: string;
    partner1Amount: number;
    partner2Amount: number;
  }[] = [];

  const allCategories = new Set([
    ...Object.keys(spending1),
    ...Object.keys(spending2),
  ]);

  for (const category of allCategories) {
    const amount1 = spending1[category] ?? 0;
    const amount2 = spending2[category] ?? 0;
    if (amount1 > 100 && amount2 > 100) {
      overlappingHighSpend.push({
        category,
        partner1Amount: amount1,
        partner2Amount: amount2,
      });
    }
  }

  if (overlappingHighSpend.length > 0) {
    const insight = await generateInsight(
      "You're a warm, encouraging financial advisor for a married couple. Both partners are spending a good amount in the same categories — this isn't about blame, it's about awareness and teamwork. Gently point it out and suggest they chat about it during their next Money Date. Maybe they can coordinate or set a shared approach. You're on the same team! Keep it warm and encouraging.",
      {
        partner1Name: memberSpending[partner1].name,
        partner2Name: memberSpending[partner2].name,
        overlappingCategories: overlappingHighSpend,
      }
    );

    alerts.push({
      agentType: AgentType.CouplesSync,
      severity: "info",
      title: "Both partners spending heavily in same categories",
      message: insight,
    });
  }

  return alerts;
};

// ─── Rate Watcher Agent ────────────────────────────────────────
// Checks if savings accounts might benefit from higher-yield alternatives.
// Note: Plaid doesn't provide interest rates, so this checks balance size
// and suggests reviewing rates for large savings balances.

const rateWatcher: AgentFn = async (householdId) => {
  const alerts: AgentAlert[] = [];

  const savingsAccounts = await prisma.linkedAccount.findMany({
    where: {
      householdId,
      accountType: "depository",
      accountSubtype: "savings",
      isActive: true,
    },
    select: {
      accountName: true,
      currentBalance: true,
      institutionName: true,
    },
  });

  // Flag savings accounts with significant balances that could earn more
  const largeBalanceAccounts = savingsAccounts.filter(
    (a) => a.currentBalance > 1000
  );

  if (largeBalanceAccounts.length > 0) {
    const totalSavings = largeBalanceAccounts.reduce(
      (sum, a) => sum + a.currentBalance,
      0
    );

    const insight = await generateInsight(
      "You're a warm, encouraging financial advisor for a married couple who manage their money together.They have significant savings — that's wonderful! Gently let them know there might be an opportunity to earn more with a high-yield savings account (top rates around 4.5% APY). Frame it as making the most of what they've already saved, not as a criticism. Keep it warm and encouraging.",
      {
        accounts: largeBalanceAccounts.map((a) => ({
          name: a.accountName,
          balance: a.currentBalance,
          institution: a.institutionName,
        })),
        totalSavings,
        currentTopHYSARate: "4.5%",
      }
    );

    alerts.push({
      agentType: AgentType.RateWatcher,
      severity: "info",
      title: `$${totalSavings.toLocaleString()} in savings — are you earning top rates?`,
      message: insight,
    });
  }

  return alerts;
};

// ─── Portfolio Watcher Agent ──────────────────────────────────
// Monitors investment accounts, tracks allocation drift, large swings,
// and keeps the couple aware of their portfolio health.

const portfolioWatcher: AgentFn = async (householdId) => {
  const alerts: AgentAlert[] = [];

  const investmentAccounts = await prisma.linkedAccount.findMany({
    where: {
      householdId,
      accountType: "investment",
      isActive: true,
    },
    select: {
      accountName: true,
      currentBalance: true,
      institutionName: true,
    },
  });

  if (investmentAccounts.length === 0) return alerts;

  const totalInvestments = investmentAccounts.reduce(
    (sum, a) => sum + a.currentBalance,
    0
  );

  // Check for concentration risk (single account > 60% of portfolio)
  const concentrated = investmentAccounts.filter(
    (a) => a.currentBalance / totalInvestments > 0.6
  );

  // Check for large balances that deserve attention
  const insight = await generateInsight(
    "You're a warm, encouraging financial advisor for a married couple who manage their money and investments together. Review their investment portfolio — highlight the total value, note any concentration risks, and encourage them to review together. Celebrate the progress they've made building wealth as a team! If the portfolio is well-diversified, say so. If not, gently suggest they discuss rebalancing at their next Money Date. Keep it warm and encouraging.",
    {
      accounts: investmentAccounts.map((a) => ({
        name: a.accountName,
        balance: a.currentBalance,
        institution: a.institutionName,
        percentOfTotal: Math.round((a.currentBalance / totalInvestments) * 100),
      })),
      totalInvestments,
      hasConcentrationRisk: concentrated.length > 0,
      concentratedAccounts: concentrated.map((a) => a.accountName),
    }
  );

  alerts.push({
    agentType: AgentType.PortfolioWatcher,
    severity: concentrated.length > 0 ? "warning" : "info",
    title: `Portfolio at $${totalInvestments.toLocaleString()} — ${concentrated.length > 0 ? "concentration risk detected" : "looking healthy"}`,
    message: insight,
  });

  return alerts;
};

export const agents: Record<AgentType, AgentFn> = {
  [AgentType.SpendingAnomaly]: spendingAnomaly,
  [AgentType.BillWatcher]: billWatcher,
  [AgentType.SubscriptionAudit]: subscriptionAudit,
  [AgentType.GoalPacer]: goalPacer,
  [AgentType.CashflowForecast]: cashflowForecast,
  [AgentType.CouplesSync]: couplesSync,
  [AgentType.RateWatcher]: rateWatcher,
  [AgentType.PortfolioWatcher]: portfolioWatcher,
};
