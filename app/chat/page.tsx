"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Mic, Send, Volume2 } from "lucide-react";
import Link from "next/link";

type Message = { role: "mama" | "you"; text: string };

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "mama", text: "My dear, I’m here. Wetin dey for your mind today?" },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, sending]);

  async function sendMessage(text = input) {
    const clean = text.trim();
    if (!clean || sending) return;
    setMessages((old) => [...old, { role: "you", text: clean }]);
    setInput("");
    setSending(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Mama no hear well.");
      setMessages((old) => [...old, { role: "mama", text: data.reply }]);
    } catch (error) {
      setMessages((old) => [
        ...old,
        { role: "mama", text: error instanceof Error ? error.message : "Mama network weak small. Try again." },
      ]);
    } finally {
      setSending(false);
    }
  }

  function listen() {
    type SpeechRecognitionConstructor = new () => {
      continuous: boolean;
      interimResults: boolean;
      lang: string;
      start: () => void;
      stop: () => void;
      onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onend: () => void;
    };
    const browser = window as typeof window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const Recognition = browser.SpeechRecognition || browser.webkitSpeechRecognition;
    if (!Recognition) {
      alert("Voice recognition no dey for this browser. Type your message.");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = "en-NG";
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.onresult = (event) => {
      const text = event.results[0]?.[0]?.transcript;
      if (text) setInput(text);
    };
    recognition.onend = () => setListening(false);
    setListening(true);
    recognition.start();
  }

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-NG";
    speech.rate = 0.92;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col bg-[#fffaf4]">
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-[#eadfd3] bg-[#fffaf4]/95 px-4 backdrop-blur">
        <Link href="/" className="grid h-11 w-11 place-items-center rounded-full hover:bg-[#f8eadc]" aria-label="Back">
          <ArrowLeft size={21} />
        </Link>
        <span className="grid h-11 w-11 place-items-center rounded-full bg-[#fde2d1] text-xl">🧕🏾</span>
        <div>
          <p className="font-black">Mama</p>
          <p className="text-xs font-bold text-[#5c8c70]">● Listening</p>
        </div>
      </header>

      <div className="flex-1 space-y-4 px-4 py-6">
        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.role === "you" ? "justify-end" : "justify-start"}`}>
            <div
              className={`group max-w-[84%] rounded-[22px] px-4 py-3 text-[15px] leading-relaxed ${
                message.role === "you"
                  ? "rounded-br-md bg-[#ee6b5d] text-white"
                  : "rounded-bl-md border border-[#eadfd3] bg-white"
              }`}
            >
              {message.text}
              {message.role === "mama" && (
                <button onClick={() => speak(message.text)} className="mt-2 flex h-8 items-center gap-1 text-xs font-bold text-[#a56d55]" aria-label="Read aloud">
                  <Volume2 size={14} /> Listen
                </button>
              )}
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex justify-start">
            <div className="rounded-[22px] rounded-bl-md border border-[#eadfd3] bg-white px-5 py-4">
              <span className="flex gap-1">
                <i className="h-2 w-2 animate-bounce rounded-full bg-[#bda999]" />
                <i className="h-2 w-2 animate-bounce rounded-full bg-[#bda999] [animation-delay:.12s]" />
                <i className="h-2 w-2 animate-bounce rounded-full bg-[#bda999] [animation-delay:.24s]" />
              </span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="sticky bottom-0 border-t border-[#eadfd3] bg-[#fffaf4] p-3 pb-[max(12px,env(safe-area-inset-bottom))]">
        <div className="flex items-end gap-2">
          <button
            onClick={listen}
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${listening ? "pulse-ring bg-[#ee6b5d] text-white" : "border border-[#eadfd3] bg-white"}`}
            aria-label={listening ? "Stop listening" : "Start voice input"}
          >
            <Mic size={20} />
          </button>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                sendMessage();
              }
            }}
            rows={1}
            maxLength={1200}
            placeholder="Tell Mama..."
            className="max-h-28 min-h-12 flex-1 resize-none rounded-[22px] border border-[#eadfd3] bg-white px-4 py-3 outline-none focus:border-[#ee6b5d]"
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || sending}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#2d1d16] text-white disabled:opacity-40"
            aria-label="Send message"
          >
            <Send size={19} />
          </button>
        </div>
      </div>
    </main>
  );
}
