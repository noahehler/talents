import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const householdId = session.householdId;

    const achievements = await prisma.achievement.findMany({
      where: { householdId },
      orderBy: { unlockedAt: "desc" },
    });

    return NextResponse.json(achievements);
  } catch (error) {
    console.error("Achievements GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch achievements" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const householdId = session.householdId;
    const body = await req.json();
    const { type, name, description, icon } = body;

    if (!type || !name) {
      return NextResponse.json(
        { error: "type and name are required" },
        { status: 400 },
      );
    }

    // Prevent duplicate achievements
    const existing = await prisma.achievement.findFirst({
      where: { householdId, type },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Achievement already unlocked", achievement: existing },
        { status: 409 },
      );
    }

    const achievement = await prisma.achievement.create({
      data: {
        householdId,
        type,
        name,
        description: description || "",
        icon: icon || "",
        unlockedAt: new Date(),
      },
    });

    return NextResponse.json(achievement, { status: 201 });
  } catch (error) {
    console.error("Achievements POST error:", error);
    return NextResponse.json(
      { error: "Failed to unlock achievement" },
      { status: 500 },
    );
  }
}
