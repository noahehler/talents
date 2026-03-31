import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const goals = await prisma.goal.findMany({
      where: { householdId: session.householdId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ goals });
  } catch (error) {
    console.error("Goals GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch goals." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await req.json();
    const { name, targetAmount, deadline, icon } = body;

    if (!name || !targetAmount) {
      return NextResponse.json(
        { error: "Name and target amount are required." },
        { status: 400 }
      );
    }

    const goal = await prisma.goal.create({
      data: {
        name,
        targetAmount,
        currentAmount: 0,
        deadline: deadline ? new Date(deadline) : null,
        icon: icon || "🎯",
        householdId: session.householdId,
        createdById: session.userId,
      },
    });

    return NextResponse.json({ goal }, { status: 201 });
  } catch (error) {
    console.error("Goals POST error:", error);
    return NextResponse.json(
      { error: "Failed to create goal." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await req.json();
    const { goalId, currentAmount, name, targetAmount } = body;

    if (!goalId) {
      return NextResponse.json(
        { error: "Goal ID is required." },
        { status: 400 }
      );
    }

    const existing = await prisma.goal.findFirst({
      where: { id: goalId, householdId: session.householdId },
    });

    if (!existing) {
      return NextResponse.json({ error: "Goal not found." }, { status: 404 });
    }

    const data: Record<string, unknown> = {};
    if (currentAmount !== undefined) data.currentAmount = currentAmount;
    if (name !== undefined) data.name = name;
    if (targetAmount !== undefined) data.targetAmount = targetAmount;

    const goal = await prisma.goal.update({
      where: { id: goalId },
      data,
    });

    return NextResponse.json({ goal });
  } catch (error) {
    console.error("Goals PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update goal." },
      { status: 500 }
    );
  }
}
