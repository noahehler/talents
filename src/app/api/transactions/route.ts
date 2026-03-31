import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const spender = searchParams.get("spender");

    const where: Record<string, unknown> = {
      householdId: session.householdId,
    };

    if (category) where.category = category;
    if (spender) where.spenderTag = spender;

    if (startDate || endDate) {
      where.date = {};
      if (startDate)
        (where.date as Record<string, unknown>).gte = new Date(startDate);
      if (endDate)
        (where.date as Record<string, unknown>).lte = new Date(endDate);
    }

    const transactions = await prisma.transaction.findMany({
      where,
      orderBy: { date: "desc" },
      take: 100,
      include: {
        user: { select: { name: true } },
        account: { select: { accountName: true, institutionName: true } },
      },
    });

    return NextResponse.json({ transactions });
  } catch (error) {
    console.error("Transactions GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions." },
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
    const { transactionId, category, createRule } = body;

    if (!transactionId || !category) {
      return NextResponse.json(
        { error: "transactionId and category are required." },
        { status: 400 }
      );
    }

    // Verify the transaction belongs to this household
    const transaction = await prisma.transaction.findFirst({
      where: { id: transactionId, householdId: session.householdId },
    });

    if (!transaction) {
      return NextResponse.json({ error: "Transaction not found." }, { status: 404 });
    }

    // Update the transaction category
    const updated = await prisma.transaction.update({
      where: { id: transactionId },
      data: { category },
    });

    // Optionally create a rule so the AI remembers next time
    if (createRule && transaction.merchantName) {
      await prisma.categoryRule.upsert({
        where: {
          householdId_matchField_matchValue: {
            householdId: session.householdId,
            matchField: "merchantName",
            matchValue: transaction.merchantName,
          },
        },
        update: { assignCategory: category },
        create: {
          householdId: session.householdId,
          matchField: "merchantName",
          matchValue: transaction.merchantName,
          matchType: "exact",
          assignCategory: category,
          createdById: session.userId,
        },
      });
    }

    return NextResponse.json({ transaction: updated });
  } catch (error) {
    console.error("Transactions PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update transaction." },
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
    const { amount, merchantName, description, category, date, spenderTag, accountId } = body;

    if (!amount || !description) {
      return NextResponse.json(
        { error: "Amount and description are required." },
        { status: 400 }
      );
    }

    // For manual transactions, accountId is optional — use a default if available
    let resolvedAccountId = accountId;
    if (!resolvedAccountId) {
      const defaultAccount = await prisma.linkedAccount.findFirst({
        where: { householdId: session.householdId, isActive: true },
      });
      if (!defaultAccount) {
        return NextResponse.json(
          { error: "No linked account found. Connect a bank account first or provide an accountId." },
          { status: 400 }
        );
      }
      resolvedAccountId = defaultAccount.id;
    }

    const transaction = await prisma.transaction.create({
      data: {
        amount,
        merchantName: merchantName || null,
        description,
        category: category || "Other",
        date: date ? new Date(date) : new Date(),
        spenderTag: spenderTag || "shared",
        householdId: session.householdId,
        accountId: resolvedAccountId,
        userId: session.userId,
      },
    });

    return NextResponse.json({ transaction }, { status: 201 });
  } catch (error) {
    console.error("Transactions POST error:", error);
    return NextResponse.json(
      { error: "Failed to create transaction." },
      { status: 500 }
    );
  }
}
