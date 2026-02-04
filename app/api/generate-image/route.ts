import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    // 1. Lexica API-geeda ka raadi sawirka
    const response = await axios.get(`https://lexica.art/api/v1/search?q=${encodeURIComponent(prompt)}`);

    // 2. Haddii sawirro la helay, soo celi kan ugu horreeya
    if (response.data.images && response.data.images.length > 0) {
      return NextResponse.json({ imageUrl: response.data.images[0].src });
    } else {
      // Fallback sawir haddii Lexica waxba laga waayo
      return NextResponse.json({ imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1024" });
    }

  } catch (error: any) {
    console.error("Lexica API Error:", error.message);
    return NextResponse.json({ error: "Wuu ku guuldareystay raadinta sawirka" }, { status: 500 });
  }
}