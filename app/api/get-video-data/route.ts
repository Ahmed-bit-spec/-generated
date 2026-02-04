import { db } from "@/config/db";
import { VideoData } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const videoId = searchParams.get('videoId');

    if (!videoId) return NextResponse.json({ error: "No ID" }, { status: 400 });

    const result = await db.select().from(VideoData)
        .where(eq(VideoData.id, Number(videoId)));

    return NextResponse.json({ result: result[0] });
}