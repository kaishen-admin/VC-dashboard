import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { summary, model } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'API Key not configured in environment' }, { status: 500 });
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const prompt = `You are a professional business analyst. Based on the following summary, provide 3 strategic alerts (risks or anomalies), 3 growth opportunities, and 3 actionable business suggestions. 
    
    Data Summary: ${summary}
    
    Return the response strictly as valid JSON with keys "alerts", "opportunities", and "suggestions", each containing an array of strings. Do not include any other text except the JSON.`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Gemini API Error');
    }

    const completion = await response.json();
    const text = completion.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    // Clean JSON from potential markdown formatting
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(jsonStr);

    return NextResponse.json(result);
  } catch (error) {
    console.error('AI Insight Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
