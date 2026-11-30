"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import EarnedStars from "@/components/hero/EarnedStars";
import { playCheer, playPitch, unlockAudio, type PitchLevel } from "@/lib/audio/sounds";
import { MELODY, PITCH_LABELS } from "@/lib/boychechak";
import { awardMedal } from "@/lib/rewards";
import Flower from "./Flower";
import Nay from "@/components/mascots/Nay";
import Tanbur from "@/components/mascots/Tanbur";

type Phase = "intro" | "play" | "done";

const LEVELS: { id: PitchLevel; lift: string; color: string; size: string }[] = [
  { id: "past", lift: "mt-28 sm:mt-32", color: "bg-pomegranate", size: "h-16 w-12" },
  { id: "orta", lift: "mt-14 sm:mt-16", color: "bg-saffron", size: "h-20 w-16" },
  { id: "baland", lift: "mt-0", color: "bg-rishton", size: "h-24 w-20" },
];

const FLOWER_COLORS = ["#ffffff", "#f9d1e6", "#ffffff", "#d6e9ff", "#ffffff", "#f9d1e6", "#ffffff", "#fff1b8"];

export default function Boychechak() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [step, setStep] = useState(0);
  const [misses, setMisses] = useState(0);
  const [pressed, setPressed] = useState<PitchLevel | null>(null);
  const [listening, setListening] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  function later(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms));
  }

  function playTarget(i: number) {
    setListening(true);
    void playPitch(MELODY[i]);
    later(() => setListening(false), 800);
  }

  async function start() {
    await unlockAudio();
    setStep(0);
    setMisses(0);
    setPhase("play");
    later(() => playTarget(0), 500);
  }

  function press(level: PitchLevel) {
    if (phase !== "play" || listening) return;
    void playPitch(level);
    setPressed(level);
    later(() => setPressed(null), 250);
    if (level === MELODY[step]) {
      const next = step + 1;
      setStep(next);
      setMisses(0);
      if (next >= MELODY.length) {
        awardMedal("boychechak");
        later(() => {
          void playCheer();
          setPhase("done");
        }, 600);
      } else {
        later(() => playTarget(next), 1000);
      }
      return;
    }
    // Jazosiz: yana tinglaymiz, ikkinchi martadan keyin to‘g‘ri tugma yonib turadi
    setMisses((m) => m + 1);
    later(() => playTarget(step), 900);
  }

  const garden = (
    <div className="flex w-full items-end justify-center gap-1 rounded-[2rem] bg-[#e4f1d8] px-3 pb-2 pt-4 sm:gap-3">
      {MELODY.map((_, i) => (
        <Flower key={i} open={i < step} color={FLOWER_COLORS[i]} className="h-14 w-10 sm:h-16 sm:w-12" />
      ))}
    </div>
  );

  if (phase === "intro") {
    return (
      <div className="flex w-full flex-col items-center gap-6 text-center">
        <div className="flex items-center gap-4 rounded-[2rem] bg-white/80 p-4 sm:p-6">
          <Nay className="h-28 w-auto shrink-0 animate-bob" />
          <p className="text-left text-lg font-bold sm:text-xl">
            Bahor keldi! Boychechaklar uxlab yotibdi. Men nota chalaman — ovoz past bo‘lsa pastdagi, baland bo‘lsa
            tepadagi gulni bosing!
          </p>
        </div>
        {garden}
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
    return (
      <div className="flex w-full flex-col items-center gap-6 text-center">
        <h2 className="text-4xl font-black text-rishton">Barakalla!</h2>
        <p className="text-xl font-bold">Hamma boychechaklar uyg‘ondi! Siz past va baland ovozni ajratdingiz.</p>
        {garden}
        <EarnedStars game="boychechak" />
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

  const target = MELODY[step];
  return (
    <div className="flex w-full flex-col items-center gap-5">
      {garden}

      <div aria-live="polite" className="flex min-h-20 items-center justify-center text-center">
        {misses > 0 && !listening ? (
          <div className="flex items-center gap-3 rounded-3xl bg-white/80 p-3">
            <Tanbur className="h-16 w-auto shrink-0" />
            <p className="text-lg font-bold">Yaxshi urinish! Yana tinglab ko‘ring.</p>
          </div>
        ) : (
          <p className="text-2xl font-black">{listening ? "Tinglang..." : "Qaysi gul?"}</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => playTarget(step)}
        disabled={listening}
        className="rounded-full bg-white px-6 py-3 text-lg font-black shadow-[0_4px_0_rgba(42,35,80,0.2)] active:translate-y-1"
      >
        ↻ Yana tinglash
      </button>

      <div className="flex w-full items-start justify-center gap-3 sm:gap-8">
        {LEVELS.map((l) => {
          const hint = misses >= 2 && l.id === target;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => press(l.id)}
              aria-label={`${PITCH_LABELS[l.id]} ovoz`}
              className={`${l.lift} ${l.color} flex w-28 flex-col items-center gap-1 rounded-[2rem] border-4 p-3 text-white shadow-[0_8px_0_rgba(42,35,80,0.25)] transition active:translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron sm:w-36 ${
                hint ? "animate-pulse border-saffron" : "border-white/70"
              } ${pressed === l.id ? "scale-95" : ""}`}
            >
              <span className="rounded-full bg-cream p-1">
                <Flower open={false} color="#fff" className={l.size} />
              </span>
              <span className="text-xl font-black">{PITCH_LABELS[l.id]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
