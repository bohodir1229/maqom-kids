"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import EarnedStars from "@/components/hero/EarnedStars";
import { playCheer, playDoira, unlockAudio, type DoiraHit } from "@/lib/audio/sounds";
import { LEVELS, TEMPOS, extendChain, startChain } from "@/lib/rhythm";
import { awardMedal } from "@/lib/rewards";
import Doira from "./Doira";
import MedalBadge from "@/components/rewards/MedalBadge";
import HitDots from "./HitDots";
import Doiracha from "@/components/mascots/Doiracha";
import Tanbur from "@/components/mascots/Tanbur";

type Phase = "intro" | "listen" | "turn" | "levelDone" | "done";

export default function ChittiGulRitm() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [chain, setChain] = useState<DoiraHit[]>([]);
  const [level, setLevel] = useState(0);
  const [tempo, setTempo] = useState(0);
  const [pos, setPos] = useState(0);
  const [clean, setClean] = useState(true);
  const [oops, setOops] = useState(false);
  const [active, setActive] = useState<DoiraHit | null>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  function later(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms));
  }
  function clearTimers() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }
  useEffect(() => clearTimers, []);

  function flash(hit: DoiraHit) {
    setActive(hit);
    later(() => setActive(null), 160);
  }

  /** Doiracha zanjirni chalib beradi */
  function demo(seq: DoiraHit[], tempoIdx: number) {
    clearTimers();
    setPhase("listen");
    setPos(0);
    const gap = TEMPOS[tempoIdx];
    seq.forEach((hit, i) => {
      later(() => {
        void playDoira(hit);
        flash(hit);
        setCurrent(i);
      }, 700 + i * gap);
    });
    later(() => {
      setCurrent(null);
      setPhase("turn");
    }, 700 + seq.length * gap + 200);
  }

  async function start() {
    await unlockAudio();
    const first = startChain();
    setChain(first);
    setLevel(0);
    setTempo(0);
    setClean(true);
    setOops(false);
    demo(first, 0);
  }

  function hit(h: DoiraHit) {
    if (phase !== "turn") return;
    void playDoira(h);
    flash(h);
    if (h !== chain[pos]) {
      // Jazosiz: temp sekinlashadi, Doiracha yana birga chaladi
      const slower = Math.max(0, tempo - 1);
      setTempo(slower);
      setClean(false);
      setOops(true);
      setPhase("listen");
      later(() => demo(chain, slower), 1400);
      return;
    }
    const nextPos = pos + 1;
    setPos(nextPos);
    if (nextPos === chain.length) {
      setOops(false);
      void playCheer();
      if (level + 1 >= LEVELS) awardMedal("ritm");
      setPhase(level + 1 >= LEVELS ? "done" : "levelDone");
    }
  }

  function nextLevel() {
    const longer = extendChain(chain);
    const faster = clean ? Math.min(TEMPOS.length - 1, tempo + 1) : tempo;
    setChain(longer);
    setLevel(level + 1);
    setTempo(faster);
    setClean(true);
    setOops(false);
    demo(longer, faster);
  }

  if (phase === "intro") {
    return (
      <div className="flex w-full flex-col items-center gap-6 text-center">
        <Doiracha className="h-36 w-auto animate-bob" />
        <p className="max-w-xl rounded-[2rem] bg-white/80 p-5 text-lg font-bold sm:text-xl">
          Salom! Men Sho‘x Doirachaman. Men chalaman — siz takrorlaysiz! Markazni bossangiz{" "}
          <b>&quot;BUM&quot;</b>, chetini bossangiz <b>&quot;BAK&quot;</b> chiqadi.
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
    return (
      <div className="flex w-full flex-col items-center gap-5 text-center">
        <Doiracha className="h-40 w-auto animate-bob" />
        <h2 className="text-4xl font-black text-rishton">Barakalla, ritm ustasi!</h2>
        <p className="text-xl font-bold">Siz {chain.length} zarbli zanjirni yodda saqladingiz!</p>
        <div className="flex flex-col items-center rounded-3xl border-4 border-saffron bg-white px-8 py-5 shadow-[0_6px_0_rgba(42,35,80,0.2)]">
          <MedalBadge color="#1f9e96" />
          <span className="text-lg font-black">Ritm medali</span>
        </div>
        <EarnedStars game="ritm" />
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

  const status =
    phase === "listen"
      ? oops
        ? null
        : "Tinglang..."
      : phase === "turn"
        ? "Endi siz chaling!"
        : "Ajoyib! Zanjir uzayadi!";

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex w-full items-center justify-between text-lg font-black">
        <span>
          Bosqich {level + 1} / {LEVELS}
        </span>
        <span className="rounded-full bg-white px-3 py-1">
          Temp: {"♪".repeat(tempo + 1)}
        </span>
      </div>

      <div aria-live="polite" className="flex min-h-24 items-center justify-center text-center">
        {oops && phase === "listen" ? (
          <div className="flex items-center gap-3 rounded-3xl bg-white/80 p-3">
            <Tanbur className="h-20 w-auto shrink-0" />
            <p className="text-lg font-bold">Hechqisi yo‘q! Keling, sekinroq qilib birga qaytaramiz.</p>
          </div>
        ) : (
          <p className={`text-2xl font-black ${phase === "turn" ? "text-pomegranate" : ""}`}>{status}</p>
        )}
      </div>

      <HitDots chain={chain} filled={phase === "turn" || phase === "levelDone" ? pos : 0} current={current} />

      <Doira active={active} disabled={phase !== "turn"} onHit={hit} />

      {phase === "levelDone" && (
        <button
          type="button"
          onClick={nextLevel}
          className="rounded-full bg-pomegranate px-10 py-4 text-2xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] active:translate-y-1"
        >
          Keyingi zanjir →
        </button>
      )}
    </div>
  );
}
