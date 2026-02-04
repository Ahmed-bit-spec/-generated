import { NextResponse } from 'next/server';
// @ts-ignore
import gTTS from 'gtts';
import { v2 as cloudinary } from 'cloudinary';
import { writeFile, unlink } from 'fs/promises';
import path from 'path';
import os from 'os';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    // 1. Samee meel kumeel gaar ah oo codka lagu kaydiyo (Temp file)
    const tempFileName = `audio-${Date.now()}.mp3`;
    const tempFilePath = path.join(os.tmpdir(), tempFileName);

    console.log("Generating audio for text:", text.substring(0, 30) + "...");

    // 2. Isticmaal gTTS.save halkii aad ka isticmaali lahayd stream
    await new Promise((resolve, reject) => {
      const gtts = new gTTS(text, 'en');
      gtts.save(tempFilePath, (err: any) => {
        if (err) {
          console.error("gTTS Save Error:", err);
          reject(err);
        } else {
          resolve(true);
        }
      });
    });

    // 3. Upload to Cloudinary adoo ka soo qaadaya temp file-ka
    const uploadResult = await cloudinary.uploader.upload(tempFilePath, {
      resource_type: 'video', // Audio-ga 'video' ayaa loo isticmaalaa Cloudinary
      folder: 'ai-story-audio',
    });

    // 4. Tirtir temp file-ka markii upload-ku dhameystirmo
    try {
      await unlink(tempFilePath);
    } catch (e) {
      console.error("Could not delete temp file:", e);
    }

    console.log("Cloudinary Upload Success:", uploadResult.secure_url);

    return NextResponse.json({ url: uploadResult.secure_url });

  } catch (error: any) {
    console.error("Full Error Details:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}