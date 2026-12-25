import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  let body: { email?: string; plan?: "pro" | "gift"; recipient?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid checkout." }, { status: 400 });
  }
  if (!body.email?.includes("@")) return NextResponse.json({ error: "Add a valid email." }, { status: 400 });
  if (!["pro", "gift"].includes(body.plan || "")) return NextResponse.json({ error: "Choose a valid plan." }, { status: 400 });
  if (!process.env.PAYSTACK_SECRET_KEY) {
    return NextResponse.json({ error: "Payments setup dey pending. Add Paystack keys for Vercel." }, { status: 503 });
  }

  const amount = body.plan === "pro" ? 200000 : 500;
  const reference = `mama_${body.plan}_${crypto.randomUUID()}`;
  const callbackUrl = `${process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin}/gift?paid=1`;
  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: body.email,
      amount,
      reference,
      callback_url: callbackUrl,
      currency: body.plan === "gift" ? "USD" : "NGN",
      metadata: { plan: body.plan, recipient: body.recipient?.slice(0, 80) || "" },
    }),
  });
  const data = await response.json();
  if (!response.ok || !data.status) {
    return NextResponse.json({ error: "Paystack no start. Try again." }, { status: 502 });
  }
  return NextResponse.json({ authorizationUrl: data.data.authorization_url, reference });
}
