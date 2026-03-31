import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getSession(req);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const moneyDates = await prisma.moneyDate.findMany({
      where: {
        householdId: session.householdId,
      },
      orderBy: {
        weekOf: "desc",
      },
    });

    return NextResponse.json(moneyDates);
  } catch (error) {
    console.error("Failed to fetch money dates:", error);
    return NextResponse.json(
      { error: "Failed to fetch money dates" },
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
    const { weekOf, status, partner1Mood, partner2Mood, decisions, durationMinutes } = body;

    if (!weekOf) {
      return NextResponse.json(
        { error: "weekOf is required" },
        { status: 400 }
      );
    }

    const moneyDate = await prisma.moneyDate.upsert({
      where: {
        householdId_weekOf: {
          householdId: session.householdId,
          weekOf: new Date(weekOf),
        },
      },
      update: {
        status,
        partner1Mood,
        partner2Mood,
        decisions,
        durationMinutes,
        completedAt: status === "completed" ? new Date() : undefined,
      },
      create: {
        householdId: session.householdId,
        weekOf: new Date(weekOf),
        status: status ?? "in_progress",
        partner1Mood,
        partner2Mood,
        decisions,
        durationMinutes,
        completedAt: status === "completed" ? new Date() : undefined,
      },
    });

    return NextResponse.json(moneyDate, { status: 201 });
  } catch (error) {
    console.error("Failed to save money date:", error);
    return NextResponse.json(
      { error: "Failed to save money date" },
      { status: 500 }
    );
  }
}
