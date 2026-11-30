"use client";

import { useState } from "react";
import Link from "next/link";
import EarnedStars from "@/components/hero/EarnedStars";
import { INSTRUMENTS, getInstrument, type InstrumentId } from "@/lib/instruments";
import { makeRounds, type Round } from "@/lib/quiz";
import { playCheer, playInstrument } from "@/lib/audio/sounds";
import { awardCards, awardMedal } from "@/lib/rewards";
import InstrumentCard from "@/components/instruments/InstrumentCard";
import InstrumentIcon from "@/components/instruments/InstrumentIcon";
import Tanbur from "@/components/mascots/Tanbur";
import Doiracha from "@/components/mascots/Doiracha";
import Nay from "@/components/mascots/Nay";

const ROUNDS = 5;

type Phase = "intro" | "play" | "done";
type Feedback = { kind: "none" } | { kind: "correct" } | { kind: "retry"; picked: InstrumentId };

export default function SehrliCholgular() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [index, setIndex] = useState(0);
  const [wrong, setWrong] = useState<InstrumentId[]>([]);
  const [feedback, setFeedback] = useState<Feedback>({ kind: "none" });
  const [playing, setPlaying] = useState<InstrumentId | "mystery" | null>(null);

  const round = rounds[index];

  async function play(id: InstrumentId, as: InstrumentId | "mystery" = id) {
    setPlaying(as);
    const seconds = await playInstrument(id);
    window.setTimeout(() => setPlaying((p) => (p === as ? null : p)), seconds * 1000);
    return seconds;
  }

  function start() {
    const next = makeRounds(ROUNDS);
    setRounds(next);
    setIndex(0);
    setWrong([]);
    setFeedback({ kind: "none" });
    setPhase("play");
    void play(next[0].target, "mystery");
  }

  async function pick(id: InstrumentId) {
    if (!round || feedback.kind === "correct") return;
    if (id === round.target) {
      setFeedback({ kind: "correct" });
      void playCheer();
      return;
    }
    // Jazosiz: tanlangan cholg‘u o‘z ovozini chaladi, keyin sirli ovoz qaytariladi
    setWrong((w) => [...w, id]);
    setFeedback({ kind: "retry", picked: id });
    const seconds = await play(id);
    window.setTimeout(() => void play(round.target, "mystery"), seconds * 1000 + 500);
  }

  function next() {
    if (index + 1 >= rounds.length) {
      awardCards(rounds.map((r) => r.target));
      awardMedal("cholgular");
      setPhase("done");
      return;
    }
    const n = index + 1;
    setIndex(n);
    setWrong([]);
    setFeedback({ kind: "none" });
    void play(rounds[n].target, "mystery");
  }

  if (phase === "intro") {
    return (
      <div className="flex w-full flex-col items-center gap-8">
        <div className="flex items-center gap-4 rounded-[2rem] bg-white/80 p-4 sm:p-6">
          <Nay className="h-28 w-auto shrink-0 animate-bob" />
          <p className="text-lg font-bold sm:text-xl">
            Salom! Men Nozik Nayman. Avval cholg‘ularni bosib, ovozini tinglang. Keyin o‘yinni boshlaymiz!
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3">
          {INSTRUMENTS.map((inst) => (
            <InstrumentCard
              key={inst.id}
              instrument={inst}
              state={playing === inst.id ? "playing" : "idle"}
              onClick={() => void play(inst.id)}
              label={`${inst.name} ovozini tinglash`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={start}
          className="rounded-full bg-pomegranate px-10 py-5 text-2xl font-black text-white shadow-[0_8px_0_rgba(42,35,80,0.3)] transition hover:-translate-y-1 active:translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron"
        >
          ▶ O‘yinni boshlash
        </button>
      </div>
    );
  }

  if (phase === "done") {
    const found = rounds.map((r) => getInstrument(r.target));
    return (
      <div className="flex w-full flex-col items-center gap-6 text-center">
        <Doiracha className="h-40 w-auto animate-bob" />
        <h2 className="text-4xl font-black text-rishton">Barakalla!</h2>
        <p className="text-xl font-bold">Siz {found.length} ta cholg‘uni ovozidan topdingiz!</p>
        <div className="flex flex-wrap justify-center gap-3">
          {found.map((inst) => (
            <div
              key={inst.id}
              className="flex w-36 flex-col items-center rounded-3xl border-4 border-saffron bg-white p-3 shadow-[0_6px_0_rgba(42,35,80,0.2)]"
            >
              <InstrumentIcon id={inst.id} className="h-20 w-20" />
              <span className="text-lg font-black">{inst.name}</span>
              <span className="text-xs font-semibold opacity-75">{inst.fact}</span>
            </div>
          ))}
        </div>
        <EarnedStars game="cholgular" />
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={start}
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

  // phase === "play"
  const target = getInstrument(round.target);
  return (
    <div className="flex w-full flex-col items-center gap-6">
      {/* yulduzlar — jarayon */}
      <ol className="flex gap-2" aria-label={`${index + 1}-savol, jami ${rounds.length}`}>
        {rounds.map((r, i) => (
          <li
            key={r.target}
            className={`text-3xl ${i < index || (i === index && feedback.kind === "correct") ? "text-saffron" : "text-ink/20"}`}
          >
            ★
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={() => void play(round.target, "mystery")}
        className={`flex items-center gap-3 rounded-full bg-rishton px-8 py-5 text-2xl font-black text-white shadow-[0_8px_0_rgba(42,35,80,0.3)] transition active:translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron ${
          playing === "mystery" ? "animate-pulse" : ""
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
          <path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor" />
          <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Yana tinglash
      </button>

      <p className="text-center text-xl font-bold">Qaysi cholg‘u chalyapti?</p>

      <div className="grid w-full grid-cols-3 gap-3 sm:gap-5">
        {round.options.map((id) => {
          const inst = getInstrument(id);
          const state =
            feedback.kind === "correct"
              ? id === round.target
                ? "correct"
                : "dim"
              : wrong.includes(id)
                ? "dim"
                : playing === id
                  ? "playing"
                  : "idle";
          return <InstrumentCard key={id} instrument={inst} state={state} onClick={() => void pick(id)} />;
        })}
      </div>

      <div aria-live="polite" className="flex min-h-28 w-full items-center justify-center">
        {feedback.kind === "correct" && (
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="text-2xl font-black text-leaf">To‘g‘ri! Bu — {target.name}!</p>
            <p className="text-lg font-semibold">{target.fact}</p>
            <button
              type="button"
              onClick={next}
              className="rounded-full bg-pomegranate px-10 py-4 text-2xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] active:translate-y-1"
            >
              {index + 1 >= rounds.length ? "Natija ★" : "Keyingisi →"}
            </button>
          </div>
        )}
        {feedback.kind === "retry" && (
          <div className="flex items-center gap-3 rounded-3xl bg-white/80 p-3">
            <Tanbur className="h-24 w-auto shrink-0" />
            <p className="text-lg font-bold">
              Bu — {getInstrument(feedback.picked).name} ovozi edi. Hechqisi yo‘q, keling, yana birga tinglaymiz!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
