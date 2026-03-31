import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { plaidClient } from "@/lib/plaid";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const linkedAccounts = await prisma.linkedAccount.findMany({
      where: { householdId: session.householdId, isActive: true },
    });

    if (linkedAccounts.length === 0) {
      return NextResponse.json(
        { error: "No linked accounts found." },
        { status: 404 }
      );
    }

    let totalSynced = 0;

    for (const account of linkedAccounts) {
      const response = await plaidClient.transactionsSync({
        access_token: account.plaidAccessToken,
      });

      const { added, modified, removed } = response.data;

      for (const tx of [...added, ...modified]) {
        await prisma.transaction.upsert({
          where: { plaidTransactionId: tx.transaction_id },
          update: {
            amount: tx.amount,
            merchantName: tx.merchant_name || tx.name,
            description: tx.name,
            category: tx.personal_finance_category?.primary || "Other",
            date: new Date(tx.date),
            pending: tx.pending,
          },
          create: {
            plaidTransactionId: tx.transaction_id,
            amount: tx.amount,
            merchantName: tx.merchant_name || tx.name,
            description: tx.name,
            category: tx.personal_finance_category?.primary || "Other",
            date: new Date(tx.date),
            pending: tx.pending,
            householdId: session.householdId,
            accountId: account.id,
          },
        });
      }

      for (const tx of removed) {
        if (tx.transaction_id) {
          await prisma.transaction.deleteMany({
            where: { plaidTransactionId: tx.transaction_id },
          });
        }
      }

      // Update last synced
      await prisma.linkedAccount.update({
        where: { id: account.id },
        data: { lastSynced: new Date() },
      });

      totalSynced += added.length + modified.length;
    }

    return NextResponse.json({ synced: totalSynced });
  } catch (error) {
    console.error("Plaid sync error:", error);
    return NextResponse.json(
      { error: "Failed to sync transactions." },
      { status: 500 }
    );
  }
}
