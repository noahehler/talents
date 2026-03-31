import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const alerts = await prisma.alert.findMany({
      where: {
        householdId: session.householdId,
        dismissed: false,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ alerts });
  } catch (error) {
    console.error("Alerts GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch alerts." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await req.json();
    const { alertId, action } = body;

    if (!alertId || !action) {
      return NextResponse.json(
        { error: "Alert ID and action are required." },
        { status: 400 }
      );
    }

    // Verify alert belongs to household
    const existing = await prisma.alert.findFirst({
      where: { id: alertId, householdId: session.householdId },
    });

    if (!existing) {
      return NextResponse.json({ error: "Alert not found." }, { status: 404 });
    }

    const data: Record<string, unknown> = {};
    if (action === "read") {
      data.read = true;
    } else if (action === "dismiss") {
      data.dismissed = true;
    } else {
      return NextResponse.json(
        { error: "Action must be 'read' or 'dismiss'." },
        { status: 400 }
      );
    }

    const alert = await prisma.alert.update({
      where: { id: alertId },
      data,
    });

    return NextResponse.json({ alert });
  } catch (error) {
    console.error("Alerts PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update alert." },
      { status: 500 }
    );
  }
}
