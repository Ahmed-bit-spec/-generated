import { v2 as cloudinary } from 'cloudinary';
import { NextResponse } from 'next/server';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req: Request) {
  try {
    const { imageUrl } = await req.json();
    // Ku shub Cloudinary adoo isticmaalaya URL-ka
    const uploadRes = await cloudinary.uploader.upload(imageUrl, {
      folder: 'ai-story-images',
    });
    return NextResponse.json({ url: uploadRes.secure_url });
  } catch (error) {
    return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
  }
}