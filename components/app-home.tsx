"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronRight,
  Heart,
  Home,
  Mic,
  MoonStar,
  MoreHorizontal,
  Share2,
  Sparkles,
  UserRound,
} from "lucide-react";

const moods = [
  { emoji: "🥹", label: "Heavy" },
  { emoji: "😌", label: "Soft" },
  { emoji: "😊", label: "Okay" },
  { emoji: "😄", label: "Joyful" },
];

const topics = [
  { emoji: "💛", title: "Relationship", text: "Talk am through" },
  { emoji: "💰", title: "Money", text: "Small budgeting" },
  { emoji: "🥱", title: "Tired", text: "Rest small" },
  { emoji: "🍲", title: "Food", text: "Mama knows" },
];

export default function AppHome() {
  const [name, setName] = useState("Amara");
  const [selectedMood, setSelectedMood] = useState("Heavy");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedName = localStorage.getItem("mama-name");
      const savedMood = localStorage.getItem("mama-mood");
      if (savedName) setName(savedName);
      if (savedMood) setSelectedMood(savedMood);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function chooseMood(mood: string) {
    setSelectedMood(mood);
    localStorage.setItem("mama-mood", mood);
  }

  async function shareMama() {
    const text = "Mama say: “You no dey alone. Take today one step at a time.”";
    if (navigator.share) {
      await navigator.share({ title: "Mama AI", text }).catch(() => undefined);
    } else {
      await navigator.clipboard?.writeText(text);
      alert("Mama say copied. Share am!");
    }
  }

  return (
    <div className="app-shell pb-24 md:pb-10">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-[#eadfd3] bg-[#fffaf4]/95 px-4 backdrop-blur md:h-20 md:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Mama AI home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f4b6a1] text-lg">🧕🏾</span>
          <span className="text-xl font-black tracking-tight">Mama AI</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {[
            ["Home", "/", <Home key="h" size={18} />],
            ["Talk", "/chat", <Mic key="m" size={18} />],
            ["Prayer", "/pray", <MoonStar key="p" size={18} />],
            ["Profile", "/profile", <UserRound key="u" size={18} />],
          ].map(([label, href, icon]) => (
            <a key={String(label)} href={String(href)} className="flex h-11 items-center gap-2 rounded-full px-4 text-sm font-bold hover:bg-[#f8eadc]">
              {icon}{String(label)}
            </a>
          ))}
        </nav>
        <button className="grid h-11 w-11 place-items-center rounded-full border border-[#eadfd3] bg-white" aria-label="Notifications">
          <Bell size={19} />
        </button>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-8">
        <section className="grid items-end gap-5 md:grid-cols-[1fr_240px]">
          <div>
            <p className="mb-1 text-sm font-bold text-[#a56d55]">Good morning, {name}</p>
            <h1 className="max-w-xl text-3xl leading-tight font-black md:text-5xl">
              Your mama <span className="text-[#e76d5d]">dey here</span> for you.
            </h1>
          </div>
          <div className="hidden rounded-[28px] border border-[#eadfd3] bg-white p-4 md:block">
            <p className="text-xs font-bold text-[#a56d55]">TODAY&apos;S FOCUS</p>
            <p className="mt-1 font-bold">Take one soft step.</p>
          </div>
        </section>

        <section className="mt-7 overflow-hidden rounded-[32px] bg-[#f7beaa] p-5 md:p-8">
          <div className="grid gap-5 md:grid-cols-[1fr_220px] md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-black">
                <Sparkles size={14} /> Today&apos;s check-in
              </div>
              <h2 className="text-2xl font-black">How your heart dey today?</h2>
              <div className="mt-5 flex gap-2 overflow-x-auto pb-1" role="radiogroup" aria-label="Choose your mood">
                {moods.map((mood) => (
                  <button
                    key={mood.label}
                    role="radio"
                    aria-checked={selectedMood === mood.label}
                    onClick={() => chooseMood(mood.label)}
                    className={`min-w-[76px] rounded-[20px] px-3 py-3 text-center transition ${
                      selectedMood === mood.label ? "bg-[#2d1d16] text-white" : "bg-white/85"
                    }`}
                  >
                    <span className="block text-2xl">{mood.emoji}</span>
                    <span className="mt-1 block text-xs font-bold">{mood.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="hidden justify-end md:flex">
              <div className="pulse-ring grid h-36 w-36 place-items-center rounded-full border-[10px] border-white/55 bg-[#f39a7e] text-6xl">
                🧕🏾
              </div>
            </div>
          </div>
        </section>

        <section className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-black">Talk to Mama</h2>
            <a href="/chat" className="flex items-center gap-1 text-sm font-bold text-[#a56d55]">
              Open chat <ChevronRight size={16} />
            </a>
          </div>
          <a href="/chat" className="flex min-h-24 items-center justify-between rounded-[26px] border border-[#eadfd3] bg-white p-4 shadow-[0_8px_24px_rgba(80,48,34,.06)]">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#fde2d1] text-2xl">🧕🏾</span>
              <div>
                <p className="font-black">Voice or text chat</p>
                <p className="mt-1 text-sm text-[#80695e]">“Mama, abeg gist me...”</p>
              </div>
            </div>
            <span className="pulse-ring grid h-12 w-12 place-items-center rounded-full bg-[#ee6b5d] text-white">
              <Mic size={21} />
            </span>
          </a>
        </section>

        <section className="mt-7">
          <h2 className="mb-3 text-xl font-black">Small help, right now</h2>
          <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2">
            {topics.map((topic) => (
              <a key={topic.title} href="/chat" className="min-w-[168px] rounded-[24px] border border-[#eadfd3] bg-white p-4">
                <span className="text-2xl">{topic.emoji}</span>
                <p className="mt-3 font-black">{topic.title}</p>
                <p className="mt-1 text-xs font-bold text-[#a56d55]">{topic.text}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-7 grid gap-4 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-[28px] bg-[#3d2a21] p-5 text-white">
            <p className="text-xs font-black uppercase tracking-[.18em] text-[#eabf70]">Mama says</p>
            <blockquote className="mt-4 max-w-sm text-xl font-black leading-snug">
              “Your pace is still progress. No rush yourself.”
            </blockquote>
            <button onClick={shareMama} className="mt-5 flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-black text-[#3d2a21]">
              <Share2 size={17} /> Share this
            </button>
            <span className="absolute -right-5 -bottom-8 rotate-12 text-8xl opacity-10">🧕🏾</span>
          </div>
          <a href="/pray" className="rounded-[28px] border border-[#eadfd3] bg-[#fdf1c7] p-5">
            <div className="flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white"><MoonStar size={20} /></span>
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-black">2 min</span>
            </div>
            <p className="mt-6 text-xs font-black uppercase tracking-[.16em] text-[#9a7141]">Daily prayer</p>
            <h3 className="mt-2 text-xl font-black">Peace for where you are</h3>
          </a>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#eadfd3] bg-[#fffaf4]/95 px-3 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] md:hidden" aria-label="Mobile navigation">
        <div className="mx-auto grid max-w-md grid-cols-5">
          {[
            ["Home", "/", <Home key="h" size={20} />],
            ["Talk", "/chat", <Mic key="m" size={20} />],
            ["Pray", "/pray", <MoonStar key="p" size={20} />],
            ["Gifts", "/gift", <Heart key="g" size={20} />],
            ["Profile", "/profile", <MoreHorizontal key="u" size={20} />],
          ].map(([label, href, icon]) => (
            <a key={String(label)} href={String(href)} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-bold">
              {icon}<span>{String(label)}</span>
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
