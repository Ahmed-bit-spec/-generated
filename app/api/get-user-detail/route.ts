import { db } from "@/config/db";
import { Users } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');

    if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });

    try {
        const result = await db.select().from(Users)
            .where(eq(Users.email, email));
        
        return NextResponse.json(result[0] || null);
    } catch (error) {
        return NextResponse.json({ error: "DB Error" }, { status: 500 });
    }
}