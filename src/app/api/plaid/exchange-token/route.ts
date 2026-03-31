import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { plaidClient, getAccounts } from "@/lib/plaid";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { publicToken, institutionName, institutionId } = await req.json();

    if (!publicToken) {
      return NextResponse.json(
        { error: "Public token is required." },
        { status: 400 }
      );
    }

    const exchangeResponse = await plaidClient.itemPublicTokenExchange({
      public_token: publicToken,
    });

    const { access_token, item_id } = exchangeResponse.data;

    // Fetch accounts from Plaid to create linked accounts
    const plaidAccounts = await getAccounts(access_token);

    const linkedAccounts = await Promise.all(
      plaidAccounts.map((acct) =>
        prisma.linkedAccount.create({
          data: {
            plaidItemId: item_id,
            plaidAccessToken: access_token,
            institutionName: institutionName || "Unknown",
            institutionId: institutionId || null,
            accountName: acct.name,
            accountType: acct.type,
            accountSubtype: acct.subtype || null,
            mask: acct.mask || null,
            currentBalance: acct.balances.current || 0,
            availableBalance: acct.balances.available || null,
            currency: acct.balances.iso_currency_code || "USD",
            householdId: session.householdId,
          },
        })
      )
    );

    return NextResponse.json({
      success: true,
      itemId: item_id,
      accounts: linkedAccounts.length,
    });
  } catch (error) {
    console.error("Plaid exchange token error:", error);
    return NextResponse.json(
      { error: "Failed to exchange token." },
      { status: 500 }
    );
  }
}
