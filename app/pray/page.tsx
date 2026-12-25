"use client";

import { ArrowLeft, ChevronRight, Share2 } from "lucide-react";
import Link from "next/link";

export default function PrayerPage() {
  async function share() {
    const text = "Mama’s prayer for me today: The Lord will order my steps and give me peace for today.";
    if (navigator.share) await navigator.share({ title: "Mama AI Prayer", text }).catch(() => undefined);
    else await navigator.clipboard?.writeText(text);
  }

  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-4 py-5">
      <header className="flex h-14 items-center gap-3">
        <Link href="/" className="grid h-11 w-11 place-items-center rounded-full hover:bg-[#f8eadc]" aria-label="Back"><ArrowLeft size={21} /></Link>
        <h1 className="text-xl font-black">Daily Mama Prayer</h1>
      </header>
      <section className="mt-3 rounded-[32px] bg-[#f4cc72] p-6 text-[#2d1d16] md:p-10">
        <p className="text-xs font-black uppercase tracking-[.18em]">Today · 25 December</p>
        <div className="mt-8 grid h-32 place-items-center rounded-full border-[12px] border-white/40 bg-[#f8df9c] text-7xl">🕯️</div>
        <h2 className="mt-8 text-3xl font-black leading-tight">Peace for where you are</h2>
        <p className="mt-5 text-lg leading-8">
          Heavenly Father, meet my dear today in the exact place where they are. Calm every anxious thought,
          guide their decisions, and remind them that they are loved. Amen.
        </p>
        <blockquote className="mt-6 border-l-4 border-[#d29a34] pl-4 font-bold">
          “The Lord is near to the brokenhearted.” — Psalm 34:18
        </blockquote>
        <button onClick={share} className="mt-7 flex h-12 items-center gap-2 rounded-full bg-[#2d1d16] px-5 font-black text-white">
          <Share2 size={18} /> Share prayer
        </button>
      </section>
      <a href="/chat" className="mt-4 flex min-h-20 items-center justify-between rounded-[24px] border border-[#eadfd3] bg-white p-4">
        <div><p className="text-xs font-bold text-[#a56d55]">Want more clarity?</p><p className="mt-1 font-black">Talk with Mama</p></div>
        <ChevronRight size={20} />
      </a>
    </main>
  );
}
