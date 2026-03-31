import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const session = getSession(req);
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const { householdId } = session;

    // Fetch the household and verify it's engaged
    const household = await prisma.household.findUnique({
      where: { id: householdId },
    });

    if (!household) {
      return NextResponse.json(
        { error: "Household not found." },
        { status: 404 }
      );
    }

    if (household.status !== "engaged") {
      return NextResponse.json(
        { error: "This household is already married." },
        { status: 400 }
      );
    }

    // Transition to married
    const updatedHousehold = await prisma.household.update({
      where: { id: householdId },
      data: {
        status: "married",
        mergedAt: new Date(),
      },
    });

    // Create the "Just Married" achievement
    await prisma.achievement.create({
      data: {
        householdId,
        type: "just_married",
        name: "Just Married!",
        description: "You merged your finances as a married couple!",
        icon: "\u{1F492}",
      },
    });

    return NextResponse.json({
      household: {
        id: updatedHousehold.id,
        name: updatedHousehold.name,
        status: updatedHousehold.status,
        mergedAt: updatedHousehold.mergedAt,
      },
    });
  } catch (error) {
    console.error("Merge error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
