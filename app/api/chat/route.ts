import { NextRequest, NextResponse } from "next/server";

const buckets = new Map<string, { count: number; reset: number }>();

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || bucket.reset < now) buckets.set(ip, { count: 1, reset: now + 60_000 });
  else if (bucket.count >= 12) {
    return NextResponse.json({ error: "Mama dey rest small. Try again in one minute." }, { status: 429 });
  } else bucket.count++;

  let body: { message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid message." }, { status: 400 });
  }
  const message = body.message?.trim();
  if (!message || message.length > 1200) {
    return NextResponse.json({ error: "Mama need a message between 1 and 1200 characters." }, { status: 400 });
  }

  const system = `You are Mama AI, a warm, respectful African mother figure. Speak natural Nigerian Pidgin plus light Yoruba, Hausa or Igbo only when natural. Be practical, caring and nonjudgmental. Never diagnose or prescribe. For relationship, money, tiredness and food give simple useful advice. Use optional Christian encouragement only if appropriate. For crisis or self-harm cues, respond calmly and urge immediate support from trusted people and local emergency/crisis services. Keep replies under 120 words.`;

  const geminiKey = process.env.GEMINI_API_KEY;
  const geminiModel = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  if (geminiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: [{ role: "user", parts: [{ text: message }] }],
            generationConfig: { temperature: 0.8, maxOutputTokens: 300 },
          }),
        }
      );
      if (response.ok) {
        const data = await response.json();
        const reply = data.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text).join("")?.trim();
        if (reply) return NextResponse.json({ reply, provider: "gemini" });
      }
    } catch {}
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${openaiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: system },
            { role: "user", content: message },
          ],
          temperature: 0.8,
          max_tokens: 300,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) return NextResponse.json({ reply, provider: "openai" });
      }
    } catch {}
  }

  const lower = message.toLowerCase();
  let reply = "My dear, I hear you. Breathe small. You don’t need to solve everything this minute. Tell me the next thing weighing on you, and we will take it one step at a time.";
  if (/money|budget|cash|rent|debt|salary/.test(lower)) reply = "My dear, before any big move, open a simple page: what comes in, what must go out, what can wait. Protect one small emergency stash, even if it is tiny. You are not irresponsible for needing help—ask a trusted person for one practical step.";
  if (/relationship|boyfriend|girlfriend|husband|wife|love/.test(lower)) reply = "For a relationship, choose respect and clarity. Speak using how you feel and what you need, not insults. If you feel unsafe or controlled, keep distance and involve a trusted person. Healthy love gives peace, not constant fear.";
  if (/tired|burn|stress|sleep|overwhelmed/.test(lower)) reply = "Your body is asking for care. Rest if you can, drink water, eat something light, and postpone the non-urgent thing. You do not have to prove strength by exhausting yourself.";
  if (/hurt myself|suicide|kill myself|self harm|can't go on|cant go on/.test(lower)) reply = "I’m really sorry you are carrying this. Please move away from anything dangerous, contact someone you trust now, and call your local emergency service. If you are in Nigeria, you can reach the Emergency Medical Services at 112. You deserve immediate support.";

  return NextResponse.json({ reply, provider: "local-safe-fallback" });
}
