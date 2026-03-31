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

    const playbooks = await prisma.playbookProgress.findMany({
      where: { householdId },
      orderBy: { startedAt: "desc" },
    });

    return NextResponse.json(playbooks);
  } catch (error) {
    console.error("Playbooks GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch playbooks" },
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
    const { playbookType, totalSteps } = body;

    if (!playbookType || !totalSteps) {
      return NextResponse.json(
        { error: "playbookType and totalSteps are required" },
        { status: 400 },
      );
    }

    // Check if playbook already started
    const existing = await prisma.playbookProgress.findFirst({
      where: { householdId, playbookType },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Playbook already started" },
        { status: 409 },
      );
    }

    const playbook = await prisma.playbookProgress.create({
      data: {
        householdId,
        playbookType,
        totalSteps,
        currentStep: 1,
        completedSteps: JSON.stringify([]),
        startedAt: new Date(),
      },
    });

    return NextResponse.json(playbook, { status: 201 });
  } catch (error) {
    console.error("Playbooks POST error:", error);
    return NextResponse.json(
      { error: "Failed to start playbook" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const householdId = session.householdId;
    const body = await req.json();
    const { playbookType, currentStep, completedSteps } = body;

    if (!playbookType) {
      return NextResponse.json(
        { error: "playbookType is required" },
        { status: 400 },
      );
    }

    const existing = await prisma.playbookProgress.findFirst({
      where: { householdId, playbookType },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Playbook not found" },
        { status: 404 },
      );
    }

    const updateData: Record<string, unknown> = {};
    if (currentStep !== undefined) updateData.currentStep = currentStep;
    if (completedSteps !== undefined)
      updateData.completedSteps = JSON.stringify(completedSteps);

    // Check if playbook is completed
    if (
      completedSteps &&
      Array.isArray(completedSteps) &&
      completedSteps.length >= existing.totalSteps
    ) {
      updateData.completedAt = new Date();
    }

    const updated = await prisma.playbookProgress.update({
      where: { id: existing.id },
      data: updateData,
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Playbooks PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update playbook" },
      { status: 500 },
    );
  }
}
