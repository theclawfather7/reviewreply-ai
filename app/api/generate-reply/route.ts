import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY!;

function buildPrompt(
  review: string,
  stars: number,
  businessName: string,
  businessType: string,
  tone: string
): string {
  const business = [businessName, businessType].filter(Boolean).join(", a ");
  const businessLine = business
    ? `The business is: ${business}.`
    : "The business type is not specified.";

  const starContext =
    stars === 1
      ? "This is a 1-star review. The response must acknowledge the problem, apologize genuinely, and invite them to reach out to resolve it. Do not be defensive."
      : stars === 2
      ? "This is a 2-star review. Acknowledge the mixed experience, thank them for the feedback, and offer to make it right."
      : stars === 3
      ? "This is a 3-star review. Thank them for honest feedback, acknowledge what fell short, and invite them back."
      : stars === 4
      ? "This is a 4-star positive review. Thank them warmly and gently invite them back to earn that 5th star."
      : "This is a 5-star review. Thank them enthusiastically and personally for the kind words.";

  const toneGuide =
    tone === "friendly"
      ? "Tone: warm, approachable, genuine — like a real person, not corporate."
      : tone === "brief"
      ? "Tone: concise and direct. Keep the reply to 2–3 sentences maximum."
      : "Tone: professional but warm. Polished but not robotic.";

  return `You are a local business owner writing a response to a customer review.

${businessLine}
${starContext}
${toneGuide}

Rules:
- Write in first person as the business owner (use "we" or "I" naturally)
- Do NOT use phrases like "Thank you for taking the time" or "We appreciate your feedback" as openers — they are overused and robotic
- Do NOT add placeholder text like [Name] or [Contact Info]
- Keep it between 3–6 sentences unless the brief tone is selected
- Sound authentic and human
- Never make up specific details not in the review

Customer review:
"""
${review.trim()}
"""

Write only the response text. No quotes, no labels, no explanation.`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      review = "",
      stars = 5,
      businessName = "",
      businessType = "",
      tone = "professional",
    } = body;

    if (!review.trim()) {
      return NextResponse.json({ error: "Review text is required." }, { status: 400 });
    }

    if (!GOOGLE_API_KEY) {
      return NextResponse.json({ error: "API key not configured." }, { status: 500 });
    }

    const prompt = buildPrompt(review, stars, businessName, businessType, tone);

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemma-3-4b-it:generateContent?key=${GOOGLE_API_KEY}`;

    const geminiRes = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 300,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_NONE",
          },
        ],
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini error:", errText);
      return NextResponse.json(
        { error: "AI service unavailable. Please try again." },
        { status: 502 }
      );
    }

    const geminiData = await geminiRes.json();

    const replyText =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!replyText) {
      return NextResponse.json(
        { error: "No reply generated. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ reply: replyText });
  } catch (err) {
    console.error("Route error:", err);
    return NextResponse.json({ error: "Unexpected error. Please try again." }, { status: 500 });
  }
}
