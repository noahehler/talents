import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { inviteCode } = await req.json();

    if (!inviteCode) {
      return NextResponse.json(
        { error: "Invite code is required." },
        { status: 400 }
      );
    }

    const household = await prisma.household.findUnique({
      where: { inviteCode },
      include: {
        members: { select: { id: true } },
      },
    });

    if (!household) {
      return NextResponse.json(
        { error: "Invalid invite code." },
        { status: 404 }
      );
    }

    // Check if household already has 2 members
    if (household.members.length >= 2) {
      return NextResponse.json(
        { error: "This household already has two members." },
        { status: 400 }
      );
    }

    // Check if user is already in this household
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
    });

    if (user?.householdId === household.id) {
      return NextResponse.json(
        { error: "You are already a member of this household." },
        { status: 400 }
      );
    }

    // Move user to new household
    await prisma.user.update({
      where: { id: session.userId },
      data: { householdId: household.id },
    });

    return NextResponse.json({
      success: true,
      household: { id: household.id, name: household.name },
    });
  } catch (error) {
    console.error("Invite join error:", error);
    return NextResponse.json(
      { error: "Failed to join household." },
      { status: 500 }
    );
  }
}
