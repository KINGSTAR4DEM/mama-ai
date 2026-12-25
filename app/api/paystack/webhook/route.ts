import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: NextRequest) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return NextResponse.json({ error: "Payment setup missing" }, { status: 503 });
  const signature = request.headers.get("x-paystack-signature") || "";
  const raw = await request.text();
  const expected = createHmac("sha512", secret).update(raw).digest("hex");
  const valid =
    signature.length === expected.length &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!valid) return NextResponse.json({ error: "Invalid signature" }, { status: 401 });

  const event = JSON.parse(raw);
  if (event.event !== "charge.success") return NextResponse.json({ received: true });
  const data = event.data;
  const reference = data.reference;
  if (!reference) return NextResponse.json({ error: "Missing reference" }, { status: 400 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && serviceRole) {
    const supabase = createClient(url, serviceRole);
    await supabase.from("payment_events").upsert(
      {
        reference,
        status: "successful",
        amount: data.amount,
        currency: data.currency,
        customer_email: data.customer?.email,
        plan: data.metadata?.plan || "free",
        recipient: data.metadata?.recipient || null,
        provider_payload: data,
      },
      { onConflict: "reference" }
    );
  }
  return NextResponse.json({ received: true });
}
