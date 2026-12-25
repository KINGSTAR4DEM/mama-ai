"use client";

import { ArrowLeft, Gift, LoaderCircle } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function GiftPage() {
  const [email, setEmail] = useState("");
  const [recipient, setRecipient] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function startPayment() {
    setError("");
    if (!email.includes("@") || !recipient.trim()) {
      setError("Add your email and the person Mama go care for.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, plan: "gift", recipient: recipient.trim() }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Payment no start.");
      if (data.authorizationUrl) window.location.href = data.authorizationUrl;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Try payment again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-4 py-5">
      <header className="flex h-14 items-center gap-3">
        <Link href="/" className="grid h-11 w-11 place-items-center rounded-full hover:bg-[#f8eadc]" aria-label="Back"><ArrowLeft size={21} /></Link>
        <h1 className="text-xl font-black">Gift Mama</h1>
      </header>
      <section className="mt-4 overflow-hidden rounded-[32px] border border-[#eadfd3] bg-white">
        <div className="bg-[#f7beaa] p-6 text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white text-4xl">🎁</span>
          <h2 className="mt-4 text-3xl font-black">Let Mama dey for them</h2>
          <p className="mt-2 text-sm font-bold">A warm monthly gift for someone at home.</p>
        </div>
        <div className="p-5">
          <label className="block text-sm font-bold">Your email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-2 h-12 w-full rounded-[16px] border border-[#eadfd3] px-4 outline-none focus:border-[#ee6b5d]" />
          </label>
          <label className="mt-4 block text-sm font-bold">Mama recipient&apos;s name
            <input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Mum, Sister Ada..." className="mt-2 h-12 w-full rounded-[16px] border border-[#eadfd3] px-4 outline-none focus:border-[#ee6b5d]" />
          </label>
          {error && <p className="mt-3 rounded-xl bg-[#fff0ed] px-3 py-2 text-sm font-bold text-[#b54d43]" role="alert">{error}</p>}
          <button onClick={startPayment} disabled={loading} className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#ee6b5d] font-black text-white disabled:opacity-60">
            {loading ? <LoaderCircle className="animate-spin" size={20} /> : <Gift size={20} />}
            Gift Mama · $5/month
          </button>
          <p className="mt-3 text-center text-xs text-[#80695e]">Secure checkout by Paystack. Cancel anytime.</p>
        </div>
      </section>
    </main>
  );
}
