import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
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

    const funMoney = await prisma.funMoney.upsert({
      where: {
        userId: session.userId,
      },
      update: {
        monthlyAllowance,
      },
      create: {
        userId: session.userId,
        monthlyAllowance,
      },
    });

    return NextResponse.json(funMoney, { status: 201 });
  } catch (error) {
    console.error("Failed to set up fun money:", error);
    return NextResponse.json(
      { error: "Failed to set up fun money" },
      { status: 500 }
    );
  }
}
