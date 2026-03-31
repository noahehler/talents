import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const householdId = session.householdId;

    const latestScore = await prisma.financialHealthScore.findFirst({
      where: { householdId },
      orderBy: { createdAt: "desc" },
    });

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const history = await prisma.financialHealthScore.findMany({
      where: {
        householdId,
        createdAt: { gte: sixMonthsAgo },
      },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({ current: latestScore, history });
  } catch (error) {
    console.error("Health score GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch health score" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const householdId = session.householdId;

    const [accounts, goals, transactions] = await Promise.all([
      prisma.linkedAccount.findMany({ where: { householdId, isActive: true } }),
      prisma.goal.findMany({ where: { householdId } }),
      prisma.transaction.findMany({
        where: { householdId },
        orderBy: { date: "desc" },
        take: 500,
      }),
    ]);

    // Emergency Fund Score: months of expenses covered
    const totalBalance = accounts
      .filter((a) => a.accountType === "depository")
      .reduce((sum, a) => sum + a.currentBalance, 0);
    const monthlyExpenses =
      transactions
        .filter((t) => t.amount < 0)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0) / 6 || 1;
    const monthsCovered = totalBalance / monthlyExpenses;
    const emergencyFundScore = Math.min(100, Math.round((monthsCovered / 6) * 100));

    // Debt Score: based on debt-to-income ratio
    const totalDebt = accounts
      .filter((a) => a.accountType === "credit" || a.accountType === "loan")
      .reduce((sum, a) => sum + Math.abs(a.currentBalance), 0);
    const monthlyIncome =
      transactions
        .filter((t) => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0) / 6 || 1;
    const dti = totalDebt / (monthlyIncome * 12);
    const debtScore = Math.max(0, Math.min(100, Math.round((1 - dti) * 100)));

    // Savings Rate Score
    const totalIncome = transactions
      .filter((t) => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const savingsRate = totalIncome > 0 ? (totalIncome - totalExpenses) / totalIncome : 0;
    const savingsRateScore = Math.min(100, Math.round(savingsRate * 500));

    // Spending Stability Score
    const monthlySpending: Record<string, number> = {};
    transactions
      .filter((t) => t.amount < 0)
      .forEach((t) => {
        const d = new Date(t.date);
        const key = `${d.getFullYear()}-${d.getMonth()}`;
        monthlySpending[key] = (monthlySpending[key] || 0) + Math.abs(t.amount);
      });
    const spendingValues = Object.values(monthlySpending);
    const avgSpending =
      spendingValues.reduce((a, b) => a + b, 0) / (spendingValues.length || 1);
    const variance =
      spendingValues.reduce((sum, v) => sum + Math.pow(v - avgSpending, 2), 0) /
      (spendingValues.length || 1);
    const cv = avgSpending > 0 ? Math.sqrt(variance) / avgSpending : 0;
    const spendingStabilityScore = Math.max(0, Math.min(100, Math.round((1 - cv) * 100)));

    // Goal Progress Score
    const goalsOnTrack = goals.filter(
      (g) => g.currentAmount >= g.targetAmount * 0.5
    ).length;
    const goalProgressScore =
      goals.length > 0 ? Math.round((goalsOnTrack / goals.length) * 100) : 50;

    // Overall weighted score
    const score = Math.round(
      emergencyFundScore * 0.25 +
        debtScore * 0.2 +
        savingsRateScore * 0.2 +
        spendingStabilityScore * 0.15 +
        goalProgressScore * 0.2
    );

    const now = new Date();
    const month = new Date(now.getFullYear(), now.getMonth(), 1);

    const healthScore = await prisma.financialHealthScore.upsert({
      where: { householdId_month: { householdId, month } },
      update: {
        score,
        emergencyFundScore,
        debtScore,
        savingsRateScore,
        spendingStabilityScore,
        goalProgressScore,
        totalAssets: totalBalance,
        totalDebt,
        monthlyIncome,
        monthlySpending: totalExpenses / 6,
        savingsRate,
      },
      create: {
        householdId,
        score,
        month,
        emergencyFundScore,
        debtScore,
        savingsRateScore,
        spendingStabilityScore,
        goalProgressScore,
        totalAssets: totalBalance,
        totalDebt,
        monthlyIncome,
        monthlySpending: totalExpenses / 6,
        savingsRate,
      },
    });

    return NextResponse.json(healthScore, { status: 201 });
  } catch (error) {
    console.error("Health score POST error:", error);
    return NextResponse.json(
      { error: "Failed to calculate health score" },
      { status: 500 }
    );
  }
}
