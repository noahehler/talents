import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, signJwt, setAuthCookie } from "@/lib/auth";
import { randomBytes } from "crypto";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password, householdName, inviteCode, status, weddingDate } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required." },
        { status: 400 }
      );
    }

    // Validate status if provided
    const householdStatus = status === "engaged" ? "engaged" : "married";

    // Check if user already exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(password);

    let householdId: string;
    let returnInviteCode: string | undefined;

    if (inviteCode) {
      // Join existing household
      const household = await prisma.household.findUnique({
        where: { inviteCode },
      });
      if (!household) {
        return NextResponse.json(
          { error: "Invalid invite code." },
          { status: 404 }
        );
      }
      householdId = household.id;
      returnInviteCode = household.inviteCode;
    } else {
      // Create new household
      if (!householdName) {
        return NextResponse.json(
          { error: "Household name is required when creating a new household." },
          { status: 400 }
        );
      }

      const code = randomBytes(6).toString("hex").toUpperCase();

      const householdData: {
        name: string;
        inviteCode: string;
        status: string;
        weddingDate?: Date;
      } = {
        name: householdName,
        inviteCode: code,
        status: householdStatus,
      };

      if (householdStatus === "engaged" && weddingDate) {
        householdData.weddingDate = new Date(weddingDate);
      }

      const household = await prisma.household.create({
        data: householdData,
      });

      householdId = household.id;
      returnInviteCode = household.inviteCode;
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: hashedPassword,
        householdId,
        isHouseholdOwner: !inviteCode, // Owner if they created the household
      },
    });

    const token = await signJwt({ userId: user.id, householdId });
    const response = NextResponse.json(
      {
        user: { id: user.id, name: user.name, email: user.email, householdId },
        inviteCode: returnInviteCode,
      },
      { status: 201 }
    );

    setAuthCookie(response, token);
    return response;
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
