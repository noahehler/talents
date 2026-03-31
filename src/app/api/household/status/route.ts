import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const { householdId } = session;

    const household = await prisma.household.findUnique({
      where: { id: householdId },
      include: {
        members: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!household) {
      return NextResponse.json(
        { error: "Household not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: household.status,
      weddingDate: household.weddingDate,
      mergedAt: household.mergedAt,
      memberCount: household.members.length,
      members: household.members,
    });
  } catch (error) {
    console.error("Household status error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
