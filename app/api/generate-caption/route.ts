import { AssemblyAI } from 'assemblyai';
import { NextResponse } from 'next/server';

const client = new AssemblyAI({
  apiKey: process.env.ASSEMBLY_AI_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    const { audioUrl } = await req.json();

    if (!audioUrl) {
      return NextResponse.json({ error: "Audio URL is required" }, { status: 400 });
    }

    console.log("Transcribing audio from Cloudinary:", audioUrl);

    // .transcribe() waits for the file to be processed and returns the result
    const transcript = await client.transcripts.transcribe({
      audio: audioUrl,
    });

    // We specifically want the 'words' array which contains timestamps
    if (transcript.status === 'error') {
      throw new Error(transcript.error);
    }

    return NextResponse.json({ 
      success: true,
      captions: transcript.words // This is the gold mine!
    });

  } catch (error: any) {
    console.error("AssemblyAI Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}