import { NextRequest, NextResponse } from 'next/server';
import { db } from "@/config/db";
import { Users } from "@/config/schema";
import { eq } from "drizzle-orm";
import { getAuth } from "@clerk/nextjs/server";
import { sql } from 'drizzle-orm';

export async function POST(req: NextRequest) {
  try {
    const { sessionClaims } = getAuth(req);
    const email = sessionClaims?.email as string;

    if (!email) {
      return NextResponse.json({ error: "Email not found in session" }, { status: 400 });
    }

    const body = await req.json();
    const { credits } = body;

    // Update the user's credits by adding the purchased credits.
    await db.update(Users)
      .set({ credits: sql`${Users.credits} + ${credits}` })
      .where(eq(Users.email, email));

    return NextResponse.json({ success: true, message: "Credits added successfully" });

  } catch (error) {
    console.error("Purchase credits error:", error);
    return NextResponse.json({ error: "Failed to purchase credits" }, { status: 500 });
  }
}