"use client";

import { useState } from "react";
import Link from "next/link";
import EarnedStars from "@/components/hero/EarnedStars";
import { playCheer, playMelody, unlockAudio } from "@/lib/audio/sounds";
import { PIECE_COLORS, PUZZLE_LEVELS } from "@/lib/tanovar";
import { awardMedal } from "@/lib/rewards";
import PieceArt from "./PieceArt";
import SpeakerIcon from "@/components/ui/SpeakerIcon";
import Tanbur from "@/components/mascots/Tanbur";
import Nay from "@/components/mascots/Nay";
import MedalBadge from "@/components/rewards/MedalBadge";

type Phase = "intro" | "play" | "done";
type Feedback = "none" | "wrong" | "right";

function shuffled(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // hech bo‘lmasa bitta bo‘lak joyidan siljigan bo‘lsin
  if (a.every((v, i) => v === i)) a.reverse();
  return a;
}

export default function TanovarPuzzle() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [levelIdx, setLevelIdx] = useState(0);
  const [pool, setPool] = useState<number[]>([]);
  const [slots, setSlots] = useState<(number | null)[]>([]);
  const [locked, setLocked] = useState<boolean[]>([]);
  const [feedback, setFeedback] = useState<Feedback>("none");
  const [busy, setBusy] = useState(false);

  const level = PUZZLE_LEVELS[levelIdx];

  async function playSeq(seq: string[][]) {
    setBusy(true);
    const secs = await playMelody(seq.flat());
    window.setTimeout(() => setBusy(false), secs * 1000);
  }

  function setupLevel(i: number) {
    const n = PUZZLE_LEVELS[i].pieces.length;
    setLevelIdx(i);
    setPool(shuffled(n));
    setSlots(Array<number | null>(n).fill(null));
    setLocked(Array<boolean>(n).fill(false));
    setFeedback("none");
    void playSeq(PUZZLE_LEVELS[i].pieces);
  }

  async function start() {
    await unlockAudio();
    setPhase("play");
    setupLevel(0);
  }

  function place(piece: number) {
    const empty = slots.findIndex((s) => s === null);
    if (empty < 0) return;
    const next = [...slots];
    next[empty] = piece;
    setSlots(next);
    setPool(pool.filter((p) => p !== piece));
    setFeedback("none");
  }

  function unplace(slot: number) {
    const piece = slots[slot];
    if (piece === null || locked[slot]) return;
    const next = [...slots];
    next[slot] = null;
    setSlots(next);
    setPool([...pool, piece]);
    setFeedback("none");
  }

  async function check() {
    const filled = slots.filter((s): s is number => s !== null);
    if (filled.length !== slots.length) return;
    await playSeq(filled.map((p) => level.pieces[p]));
    const good = slots.map((p, i) => p === i);
    const delay = filled.map((p) => level.pieces[p]).flat().length * 360 + 300;
    window.setTimeout(() => {
      if (good.every(Boolean)) {
        setLocked(good);
        setFeedback("right");
        void playCheer();
        return;
      }
      // Jazosiz: to‘g‘ri bo‘laklar qotadi, qolganlari qaytadi
      setLocked(good);
      setSlots(slots.map((p, i) => (good[i] ? p : null)));
      setPool([...pool, ...slots.filter((p, i): p is number => p !== null && !good[i])]);
      setFeedback("wrong");
    }, delay);
  }

  function nextLevel() {
    if (levelIdx + 1 >= PUZZLE_LEVELS.length) {
      awardMedal("tanovar");
      setPhase("done");
      return;
    }
    setupLevel(levelIdx + 1);
  }

  if (phase === "intro") {
    return (
      <div className="flex w-full flex-col items-center gap-6 text-center">
        <Nay className="h-36 w-auto animate-bob" />
        <p className="max-w-xl rounded-[2rem] bg-white/80 p-5 text-lg font-bold sm:text-xl">
          Shamol kuyni bo‘laklarga bo‘lib, sochib yubordi! Avval butun kuyni tinglang, keyin bo‘laklarni to‘g‘ri tartibda
          tering.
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
        <Nay className="h-36 w-auto animate-bob" />
        <h2 className="text-4xl font-black text-rishton">Ofarin, kuy ustasi!</h2>
        <p className="text-xl font-bold">Siz uchta kuyni bo‘laklardan to‘g‘ri yig‘dingiz!</p>
        <div className="flex flex-col items-center rounded-3xl border-4 border-saffron bg-white px-8 py-4">
          <MedalBadge color="#1e63b0" />
          <span className="text-lg font-black">Kuy ustasi medali</span>
        </div>
        <EarnedStars game="tanovar" />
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

  const allFilled = slots.every((s) => s !== null);
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex w-full flex-wrap items-center justify-between gap-2 text-lg font-black">
        <span>
          {levelIdx + 1}-kuy: «{level.title}»
        </span>
        <button
          type="button"
          disabled={busy}
          onClick={() => void playSeq(level.pieces)}
          className="rounded-full bg-rishton px-5 py-2 text-white shadow-[0_4px_0_rgba(42,35,80,0.25)] active:translate-y-1 disabled:opacity-60"
        >
          <span className="flex items-center gap-2"><SpeakerIcon /> Butun kuyni tinglash</span>
        </button>
      </div>

      {/* uyalar */}
      <ol className="grid w-full gap-2" style={{ gridTemplateColumns: `repeat(${slots.length}, minmax(0, 1fr))` }}>
        {slots.map((p, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => unplace(i)}
              aria-label={p === null ? `${i + 1}-joy bo‘sh` : `${i + 1}-joydagi bo‘lakni olish`}
              className={`flex h-24 w-full flex-col items-center justify-center rounded-2xl border-4 ${
                p === null ? "border-dashed border-ink/25 bg-white/50" : locked[i] ? "border-leaf" : "border-white"
              }`}
              style={{ backgroundColor: p === null ? undefined : PIECE_COLORS[p] }}
            >
              {p === null ? (
                <span className="text-2xl font-black opacity-30">{i + 1}</span>
              ) : (
                <>
                  <PieceArt notes={level.pieces[p]} className="h-10 w-full" />
                  {locked[i] && <span className="text-sm font-black text-white">✓</span>}
                </>
              )}
            </button>
          </li>
        ))}
      </ol>

      <div aria-live="polite" className="flex min-h-20 items-center justify-center text-center">
        {feedback === "wrong" && (
          <div className="flex items-center gap-3 rounded-3xl bg-white/80 p-2 pr-4">
            <Tanbur className="h-16 w-auto shrink-0" />
            <p className="font-bold">Yashil belgili bo‘laklar joyida! Qolganlarini yana tinglab, qaytadan qo‘ying.</p>
          </div>
        )}
        {feedback === "right" && (
          <div className="flex flex-col items-center gap-3">
            <p className="text-2xl font-black text-leaf">Barakalla! Kuy to‘liq yig‘ildi!</p>
            <button
              type="button"
              onClick={nextLevel}
              className="rounded-full bg-pomegranate px-10 py-4 text-2xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] active:translate-y-1"
            >
              {levelIdx + 1 >= PUZZLE_LEVELS.length ? "Natija ★" : "Keyingi kuy →"}
            </button>
          </div>
        )}
        {feedback === "none" && (
          <p className="text-lg font-bold opacity-80">
            {allFilled ? "Tayyor bo‘lsa, tekshiramiz!" : "Bo‘lakni tinglang va «Qo‘yish» ni bosing."}
          </p>
        )}
      </div>

      {feedback !== "right" && (
        <>
          <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
            {pool.map((p) => (
              <li
                key={p}
                className="flex flex-col items-center gap-2 rounded-3xl border-4 border-white p-3 shadow-[0_6px_0_rgba(42,35,80,0.2)]"
                style={{ backgroundColor: PIECE_COLORS[p] }}
              >
                <PieceArt notes={level.pieces[p]} />
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void playSeq([level.pieces[p]])}
                    aria-label="Bo‘lakni tinglash"
                    className="rounded-full bg-white px-4 py-2 text-lg font-black active:translate-y-0.5 disabled:opacity-60"
                  >
                    <SpeakerIcon />
                  </button>
                  <button
                    type="button"
                    onClick={() => place(p)}
                    className="rounded-full bg-ink px-4 py-2 text-lg font-black text-white active:translate-y-0.5"
                  >
                    Qo‘yish
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            disabled={!allFilled || busy}
            onClick={() => void check()}
            className="rounded-full bg-turquoise px-10 py-4 text-2xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] transition active:translate-y-1 disabled:opacity-40"
          >
            ✓ Tekshirish
          </button>
        </>
      )}
    </div>
  );
}
