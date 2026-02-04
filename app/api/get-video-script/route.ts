import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Frontend-ka wuxuu soo dirayaa { topic: ... }
    const topic = body.topic; 
    
    if (!topic) {
      return NextResponse.json(
        { success: false, error: 'Topic is required' },
        { status: 400 }
      );
    }

    const openrouterApiKey = process.env.OPENROUTER_API_KEY;
    if (!openrouterApiKey) {
      return NextResponse.json(
        { success: false, error: 'API configuration error' },
        { status: 500 }
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openrouterApiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Video Generator App',
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo", 
          messages: [
            {
              role: "system",
              content: "You are a creative video script writer. Always respond with valid JSON only. Do not include markdown or explanations."
            },
            {
              role: "user",
              content: `Create a short video script about "${topic}" with 3-4 scenes. Return JSON format: { "videoTitle": "string", "scenes": [{"content": "string", "imagePrompt": "string"}] }`
            }
          ],
          response_format: { type: "json_object" }
        }),
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`OpenRouter error: ${response.status}`);
      }

      const data = await response.json();
      const script = JSON.parse(data.choices[0]?.message?.content || '{}');
      
      // MUHIIM: U soo celi qaabka Frontend-ku filayo
      return NextResponse.json({
        success: true,
        result: script
      });
      
    } catch (fetchError: any) {
      clearTimeout(timeout);
      // Fallback xog ah haddii API uu xumaado
      const mockScript = {
        videoTitle: `Story of ${topic}`,
        scenes: [{ content: `Introduction to ${topic}`, imagePrompt: `Cinematic shot of ${topic}` }]
      };
      return NextResponse.json({ success: true, result: mockScript });
    }
    
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}