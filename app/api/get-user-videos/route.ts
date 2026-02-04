import { db } from "@/config/db";
import { VideoData } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');

    if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });

    const result = await db.select().from(VideoData)
        .where(eq(VideoData.createdBy, email));

    return NextResponse.json(result);
}