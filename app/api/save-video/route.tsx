import { db } from "@/config/db";
import { VideoData, Users } from "@/config/schema";
import { NextResponse } from "next/server";
import { eq, sql, and, gte } from "drizzle-orm";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        
        if (!body.createdBy) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }

        // 1. Hubi in user-ka uu haysto credits ku filan database-ka dhexdiisa
        const user = await db.select().from(Users)
            .where(eq(Users.email, body.createdBy));

        if (!user[0] || user[0].credits! < 10) {
            return NextResponse.json({ error: "Credits ma ku filna" }, { status: 403 });
        }

        // 2. Insert Video Data
        const result = await db.insert(VideoData).values({
            videoTitle: body.videoTitle,
            Script: body.videoScript,
            audioFileUrl: body.audioUrl,
            captions: body.captions,
            imageList: [body.imageUrl], 
            createdBy: body.createdBy 
        }).returning();

        // 3. Ka jar 10 credits (Kaliya haddii ay 10 ama ka badan yihiin)
        await db.update(Users)
            .set({ 
                credits: sql`${Users.credits} - 10` 
            })
            .where(and(
                eq(Users.email, body.createdBy),
                gte(Users.credits, 10)
            ));

        return NextResponse.json({ result: result });

    } catch (error) {
        console.error("DB Error:", error);
        return NextResponse.json({ error: "Database error occurred" }, { status: 500 });
    }
}