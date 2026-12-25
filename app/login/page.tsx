"use client";

import { createClient } from "@/lib/supabase/browser";
import { LoaderCircle, Mail } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function signIn() {
    setError("");
    if (!email.includes("@")) {
      setError("Add your email so Mama can recognize you.");
      return;
    }
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      setError("Account setup dey pending. Add Supabase keys in Vercel.");
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (authError) throw authError;
      setSent(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not send the sign-in link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center px-4">
      <section className="w-full max-w-md rounded-[32px] border border-[#eadfd3] bg-white p-6">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-[#f7beaa] text-3xl">🧕🏾</div>
        <h1 className="mt-5 text-3xl font-black">Welcome to Mama AI</h1>
        <p className="mt-2 text-sm leading-6 text-[#80695e]">Sign in with a secure magic link. No password to remember.</p>
        {sent ? (
          <div className="mt-6 rounded-[20px] bg-[#edf7f1] p-4 text-sm font-bold text-[#2f7d67]" role="status">
            Check your email for the sign-in link.
          </div>
        ) : (
          <>
            <label className="mt-6 block text-sm font-bold">Email
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="mt-2 h-12 w-full rounded-[16px] border border-[#eadfd3] px-4 outline-none focus:border-[#ee6b5d]" />
            </label>
            {error && <p className="mt-3 text-sm font-bold text-[#b54d43]" role="alert">{error}</p>}
            <button onClick={signIn} disabled={loading} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2d1d16] font-black text-white disabled:opacity-60">
              {loading ? <LoaderCircle className="animate-spin" size={18} /> : <Mail size={18} />}
              Send magic link
            </button>
          </>
        )}
        <Link href="/" className="mt-5 block text-center text-sm font-bold text-[#a56d55]">Continue without account</Link>
      </section>
    </main>
  );
}
