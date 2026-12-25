"use client";

import { ArrowLeft, Check, Crown } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [goal, setGoal] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setName(localStorage.getItem("mama-name") || "");
      setCity(localStorage.getItem("mama-city") || "");
      setGoal(localStorage.getItem("mama-goal") || "");
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function save() {
    localStorage.setItem("mama-name", name.trim());
    localStorage.setItem("mama-city", city.trim());
    localStorage.setItem("mama-goal", goal.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-4 py-5">
      <header className="flex h-14 items-center gap-3">
        <Link href="/" className="grid h-11 w-11 place-items-center rounded-full hover:bg-[#f8eadc]" aria-label="Back"><ArrowLeft size={21} /></Link>
        <h1 className="text-xl font-black">My Mama Profile</h1>
      </header>
      <section className="mt-4 rounded-[28px] border border-[#eadfd3] bg-white p-5">
        <h2 className="font-black">Mama&apos;s memory</h2>
        <p className="mt-1 text-sm text-[#80695e]">Saved only on this device for now.</p>
        <div className="mt-5 space-y-4">
          {[
            ["Your name", name, setName, "What Mama should call you"],
            ["City", city, setCity, "Where you dey"],
            ["Main goal", goal, setGoal, "One thing you are working toward"],
          ].map(([label, value, setter, placeholder]) => (
            <label key={String(label)} className="block">
              <span className="mb-2 block text-sm font-bold">{String(label)}</span>
              <input
                value={String(value)}
                onChange={(event) => (setter as (value: string) => void)(event.target.value)}
                placeholder={String(placeholder)}
                className="h-12 w-full rounded-[16px] border border-[#eadfd3] px-4 outline-none focus:border-[#ee6b5d]"
              />
            </label>
          ))}
        </div>
        <button onClick={save} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2d1d16] font-black text-white">
          {saved ? <><Check size={18} /> Saved</> : "Save profile"}
        </button>
      </section>
      <a href="/gift" className="mt-4 flex items-center justify-between rounded-[28px] bg-[#f7beaa] p-5">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white"><Crown size={20} /></span>
          <div><p className="font-black">Mama Pro</p><p className="text-sm">Unlimited warm guidance</p></div>
        </div>
        <span className="font-black">₦2,000/mo</span>
      </a>
    </main>
  );
}
