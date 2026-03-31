import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getSession(req);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const funMoney = await prisma.funMoney.findUnique({
      where: {
        userId: session.userId,
      },
    });

    if (!funMoney) {
      return NextResponse.json(
        { error: "Fun money not set up yet" },
        { status: 404 }
      );
    }

    // Get transactions for the current month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const transactions = await prisma.funMoneyTransaction.findMany({
      where: {
        userId: session.userId,
        createdAt: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const totalSpent = transactions.reduce((sum, tx) => sum + tx.amount, 0);

    return NextResponse.json({
      funMoney,
      transactions,
      totalSpent,
      remaining: funMoney.monthlyAllowance - totalSpent,
    });
  } catch (error) {
    console.error("Failed to fetch fun money:", error);
    return NextResponse.json(
      { error: "Failed to fetch fun money data" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession(req);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { amount, description, category } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "A positive amount is required" },
        { status: 400 }
      );
    }

    if (!description) {
      return NextResponse.json(
        { error: "Description is required" },
        { status: 400 }
      );
    }

    const funMoney = await prisma.funMoney.findUnique({
      where: {
        userId: session.userId,
      },
    });

    if (!funMoney) {
      return NextResponse.json(
        { error: "Fun money not set up. Please set up your allowance first." },
        { status: 400 }
      );
    }

    const transaction = await prisma.funMoneyTransaction.create({
      data: {
        userId: session.userId,
        amount,
        description,
        category: category ?? "other",
      },
    });

    return NextResponse.json(transaction, { status: 201 });
  } catch (error) {
    console.error("Failed to create fun money transaction:", error);
    return NextResponse.json(
      { error: "Failed to create transaction" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getSession(req);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { monthlyAllowance } = body;

    if (!monthlyAllowance || monthlyAllowance <= 0) {
      return NextResponse.json(
        { error: "A positive monthly allowance is required" },
        { status: 400 }
      );
    }

    const funMoney = await prisma.funMoney.update({
      where: {
        userId: session.userId,
      },
      data: {
        monthlyAllowance,
      },
    });

    return NextResponse.json(funMoney);
  } catch (error) {
    console.error("Failed to update fun money allowance:", error);
    return NextResponse.json(
      { error: "Failed to update allowance" },
      { status: 500 }
    );
  }
}
