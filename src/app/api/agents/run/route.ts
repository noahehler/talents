import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

interface GeneratedAlert {
  type: string;
  title: string;
  message: string;
  severity: "info" | "warning" | "urgent";
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { agentType } = await req.json();

    const household = await prisma.household.findUnique({
      where: { id: session.householdId },
      include: {
        budgets: true,
        goals: true,
        transactions: {
          orderBy: { date: "desc" },
          take: 50,
        },
      },
    });

    if (!household) {
      return NextResponse.json(
        { error: "Household not found." },
        { status: 404 }
      );
    }

    const alerts: GeneratedAlert[] = [];

    // Overspend agent
    if (!agentType || agentType === "overspend") {
      for (const budget of household.budgets) {
        const spent = household.transactions
          .filter(
            (tx: { category: string | null; amount: number }) =>
              tx.category === budget.category
          )
          .reduce(
            (sum: number, tx: { amount: number }) =>
              sum + Math.abs(tx.amount),
            0
          );

        if (spent > budget.monthlyLimit) {
          alerts.push({
            type: "spending_anomaly",
            title: `${budget.category} budget exceeded`,
            message: `You've spent $${spent.toFixed(0)} of your $${budget.monthlyLimit} ${budget.category} budget.`,
            severity: "urgent",
          });
        } else if (spent > budget.monthlyLimit * 0.8) {
          alerts.push({
            type: "spending_anomaly",
            title: `${budget.category} budget at ${Math.round((spent / budget.monthlyLimit) * 100)}%`,
            message: `You've used $${spent.toFixed(0)} of $${budget.monthlyLimit} in ${budget.category}.`,
            severity: "warning",
          });
        }
      }
    }

    // Goal tracker agent
    if (!agentType || agentType === "goal") {
      for (const goal of household.goals) {
        const pct = (goal.currentAmount / goal.targetAmount) * 100;
        if (pct >= 100 && !goal.isCompleted) {
          alerts.push({
            type: "goal_pace",
            title: `${goal.name} goal reached!`,
            message: `Congratulations! You've reached your ${goal.name} savings goal of $${goal.targetAmount}.`,
            severity: "info",
          });
        } else if (goal.deadline) {
          const daysLeft = Math.ceil(
            (goal.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
          );
          const remaining = goal.targetAmount - goal.currentAmount;
          if (daysLeft > 0 && daysLeft < 30 && remaining > 0) {
            alerts.push({
              type: "goal_pace",
              title: `${goal.name} deadline approaching`,
              message: `You need $${remaining.toFixed(0)} more in ${daysLeft} days to reach your ${goal.name} goal.`,
              severity: "warning",
            });
          }
        }
      }
    }

    // Save alerts to database
    const createdAlerts = await Promise.all(
      alerts.map((alert) =>
        prisma.alert.create({
          data: {
            ...alert,
            householdId: session.householdId,
          },
        })
      )
    );

    return NextResponse.json({
      alerts: createdAlerts,
      count: createdAlerts.length,
    });
  } catch (error) {
    console.error("Agent run error:", error);
    return NextResponse.json(
      { error: "Failed to run agents." },
      { status: 500 }
    );
  }
}
