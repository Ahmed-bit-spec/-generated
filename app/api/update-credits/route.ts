import { NextRequest, NextResponse } from 'next/server';
import { db } from "@/config/db";
import { Users } from "@/config/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, credits } = body;

    if (!email || typeof credits !== 'number') {
      return NextResponse.json(
        { error: "Email and credits are required" },
        { status: 400 }
      );
    }

    console.log(`Updating credits for ${email} to ${credits}`);

    // Check if user exists
    const userExists = await db.select().from(Users)
      .where(eq(Users.email, email));

    if (userExists.length === 0) {
      // Create user if doesn't exist
      await db.insert(Users).values({
        name: "user",
        email: email,
        credits: credits
      });
    } else {
      // Update existing user credits
      await db.update(Users)
        .set({ credits: credits })
        .where(eq(Users.email, email));
    }

    return NextResponse.json({
      success: true,
      message: "Credits updated successfully",
      credits: credits
    }, { status: 200 });

  } catch (error: any) {
    console.error("Error updating credits:", error);
    return NextResponse.json(
      { error: "Failed to update credits", details: error.message },
      { status: 500 }
    );
  }
}