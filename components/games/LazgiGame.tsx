"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import EarnedStars from "@/components/hero/EarnedStars";
import { playCheer, playDoira, playPluck, unlockAudio } from "@/lib/audio/sounds";
import { HIT_WINDOW, LAZGI_PHRASE, LAZGI_STAGES, SLOW_DOWN_AFTER } from "@/lib/lazgi";
import { awardMedal } from "@/lib/rewards";
import LazgiDancer from "./LazgiDancer";
import Tanbur from "@/components/mascots/Tanbur";
import MedalBadge from "@/components/rewards/MedalBadge";

type Phase = "intro" | "play" | "done";
type Beat = { n: number; at: number };

/** Yuqori aniqlikdagi soat (faqat hodisalarda chaqiriladi) */
function clock(): number {
  return performance.now();
}

const TOTAL_BEATS = LAZGI_STAGES.reduce((s, st) => s + st.beats, 0);

export default function LazgiGame() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [pose, setPose] = useState(0);
  const [hits, setHits] = useState(0);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState<"none" | "good" | "early" | "slow">("none");

  const timer = useRef<number | null>(null);
  const raf = useRef<number | null>(null);
  const last = useRef<Beat>({ n: -1, at: 0 });
  const next = useRef<Beat>({ n: 0, at: 0 });
  const gap = useRef(LAZGI_STAGES[0].gap);
  const hitSet = useRef<Set<number>>(new Set());
  const missStreak = useRef(0);
  const stageRef = useRef(0);
  const beatInStage = useRef(0);

  function stopAll() {
    if (timer.current) window.clearTimeout(timer.current);
    if (raf.current) window.cancelAnimationFrame(raf.current);
    timer.current = null;
    raf.current = null;
  }
  useEffect(() => stopAll, []);

  function animate() {
    const now = clock();
    const p = 1 - Math.max(0, next.current.at - now) / gap.current;
    setProgress(Math.min(1, Math.max(0, p)));
    raf.current = window.requestAnimationFrame(animate);
  }

  function tick() {
    const n = next.current.n;
    // Oldingi zarb o‘tkazib yuborildimi? (jazo yo‘q — faqat temp yumshaydi)
    if (n > 0 && !hitSet.current.has(n - 1)) {
      missStreak.current += 1;
      if (missStreak.current >= SLOW_DOWN_AFTER) {
        gap.current = Math.min(LAZGI_STAGES[0].gap, Math.round(gap.current * 1.25));
        missStreak.current = 0;
        setMessage("slow");
      }
    }
    if (n >= TOTAL_BEATS) {
      stopAll();
      awardMedal("lazgi");
      void playCheer();
      setPhase("done");
      return;
    }
    const phraseNote = LAZGI_PHRASE[n % LAZGI_PHRASE.length];
    void playDoira(n % 4 === 0 ? "bum" : "bak");
    void playPluck(phraseNote);

    const now = clock();
    last.current = { n, at: now };
    beatInStage.current += 1;
    if (beatInStage.current >= LAZGI_STAGES[stageRef.current].beats && stageRef.current < LAZGI_STAGES.length - 1) {
      stageRef.current += 1;
      beatInStage.current = 0;
      gap.current = LAZGI_STAGES[stageRef.current].gap;
      setStage(stageRef.current);
    }
    next.current = { n: n + 1, at: now + gap.current };
    timer.current = window.setTimeout(tick, gap.current);
  }

  async function start() {
    await unlockAudio();
    stopAll();
    hitSet.current = new Set();
    missStreak.current = 0;
    stageRef.current = 0;
    beatInStage.current = 0;
    gap.current = LAZGI_STAGES[0].gap;
    setHits(0);
    setStage(0);
    setPose(0);
    setMessage("none");
    setPhase("play");
    const firstAt = clock() + 1500;
    last.current = { n: -1, at: 0 };
    next.current = { n: 0, at: firstAt };
    timer.current = window.setTimeout(tick, 1500);
    raf.current = window.requestAnimationFrame(animate);
  }

  function tap() {
    if (phase !== "play") return;
    const now = clock();
    const candidates = [last.current, next.current].filter((b) => b.n >= 0 && !hitSet.current.has(b.n));
    const best = candidates.find((b) => Math.abs(now - b.at) <= HIT_WINDOW);
    if (!best) {
      setMessage("early");
      return;
    }
    hitSet.current.add(best.n);
    missStreak.current = 0;
    setHits((h) => h + 1);
    setPose((p) => p + 1);
    setMessage("good");
  }

  if (phase === "intro") {
    return (
      <div className="flex w-full flex-col items-center gap-6 text-center">
        <LazgiDancer pose={1} className="h-56 w-auto animate-bob" />
        <p className="max-w-xl rounded-[2rem] bg-white/80 p-5 text-lg font-bold sm:text-xl">
          Xorazm Lazgisi sekin boshlanadi, keyin tezlashib ketadi! Doira urilganda katta tugmani bosing — qiz raqsga
          tushadi.
        </p>
        <button
          type="button"
          onClick={() => void start()}
          className="rounded-full bg-pomegranate px-10 py-5 text-2xl font-black text-white shadow-[0_8px_0_rgba(42,35,80,0.3)] transition hover:-translate-y-1 active:translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron"
        >
          ▶ Boshlash
        </button>
      </div>
    );
  }

  if (phase === "done") {
    const ratio = hits / TOTAL_BEATS;
    const stars = ratio > 0.75 ? 3 : ratio > 0.4 ? 2 : 1;
    return (
      <div className="flex w-full flex-col items-center gap-5 text-center">
        <LazgiDancer pose={3} className="h-48 w-auto animate-bob" />
        <h2 className="text-4xl font-black text-rishton">Ofarin, raqs ustasi!</h2>
        <p className="text-xl font-bold">Siz {hits} ta zarbni tutdingiz!</p>
        <p className="text-5xl text-saffron" aria-label={`${stars} yulduz`}>
          {"★".repeat(stars)}
          <span className="text-ink/15">{"★".repeat(3 - stars)}</span>
        </p>
        <div className="flex flex-col items-center rounded-3xl border-4 border-saffron bg-white px-8 py-4">
          <MedalBadge color="#eaa030" />
          <span className="text-lg font-black">Lazgi medali</span>
        </div>
        <EarnedStars game="lazgi" />
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => void start()}
            className="rounded-full bg-turquoise px-8 py-4 text-xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] active:translate-y-1"
          >
            ↻ Yana o‘ynash
          </button>
          <Link
            href="/yutuqlar"
            className="rounded-full bg-saffron px-8 py-4 text-xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] active:translate-y-1"
          >
            ★ Yutuqlarim
          </Link>
          <Link
            href="/"
            className="rounded-full bg-white px-8 py-4 text-xl font-black shadow-[0_6px_0_rgba(42,35,80,0.2)] active:translate-y-1"
          >
            ⌂ Bosh sahifa
          </Link>
        </div>
      </div>
    );
  }

  const ringScale = 1.6 - progress * 0.6;
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex w-full items-center justify-between text-lg font-black">
        <span>{LAZGI_STAGES[stage].name}</span>
        <span className="rounded-full bg-white px-3 py-1">
          <span className="text-saffron">★</span> {hits}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-white">
        <div
          className="h-full rounded-full bg-turquoise transition-all"
          style={{ width: `${((stage + 1) / LAZGI_STAGES.length) * 100}%` }}
        />
      </div>

      <LazgiDancer pose={pose} className="h-56 w-auto sm:h-64" />

      <div aria-live="polite" className="flex min-h-16 items-center justify-center text-center">
        {message === "slow" ? (
          <div className="flex items-center gap-3 rounded-3xl bg-white/80 p-2 pr-4">
            <Tanbur className="h-14 w-auto shrink-0" />
            <p className="font-bold">Hechqisi yo‘q, biroz sekinlatdim. Doirani tinglang!</p>
          </div>
        ) : (
          <p className={`text-2xl font-black ${message === "good" ? "text-leaf" : ""}`}>
            {message === "good" ? "Zo‘r!" : message === "early" ? "Doirani kuting..." : "Tayyor turing!"}
          </p>
        )}
      </div>

      <div className="relative my-10 flex h-48 w-48 items-center justify-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-40 rounded-full border-8 border-saffron"
          style={{ transform: `scale(${ringScale})`, opacity: 0.3 + progress * 0.7 }}
        />
        <button
          type="button"
          onPointerDown={tap}
          className="relative h-40 w-40 rounded-full bg-adras text-3xl font-black text-white shadow-[0_8px_0_rgba(42,35,80,0.3)] transition active:translate-y-1 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron"
        >
          Raqs!
        </button>
      </div>
      <p className="text-center font-semibold opacity-70">Oltin halqa tugmaga tekkanda bosing.</p>
    </div>
  );
}
