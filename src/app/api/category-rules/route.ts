import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const rules = await prisma.categoryRule.findMany({
      where: { householdId: session.householdId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ rules });
  } catch (error) {
    console.error("Category rules GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch category rules." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const ruleId = searchParams.get("id");

    if (!ruleId) {
      return NextResponse.json({ error: "Rule ID is required." }, { status: 400 });
    }

    const rule = await prisma.categoryRule.findFirst({
      where: { id: ruleId, householdId: session.householdId },
    });

    if (!rule) {
      return NextResponse.json({ error: "Rule not found." }, { status: 404 });
    }

    await prisma.categoryRule.delete({ where: { id: ruleId } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Category rules DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete rule." },
      { status: 500 }
    );
  }
}
