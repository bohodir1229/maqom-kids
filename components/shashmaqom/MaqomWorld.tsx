"use client";

import { useState } from "react";
import { playCheer, playMelody } from "@/lib/audio/sounds";
import { DOOR_ROUNDS, MAQOMS, getMaqom, type MaqomId } from "@/lib/maqoms";
import Tanbur from "@/components/mascots/Tanbur";
import SpeakerIcon from "@/components/ui/SpeakerIcon";
import KeyIcon from "./KeyIcon";

type Props = { id: MaqomId; onKey: () => void; onBack: () => void };
type Door = { options: MaqomId[] };
type Step = "learn" | "doors" | "won";

function makeDoors(id: MaqomId): Door[] {
  const others = MAQOMS.map((m) => m.id).filter((x) => x !== id);
  return Array.from({ length: DOOR_ROUNDS }, () => {
    const pick = [...others].sort(() => Math.random() - 0.5).slice(0, 2);
    const options = [id, ...pick].sort(() => Math.random() - 0.5);
    return { options };
  });
}

export default function MaqomWorld({ id, onKey, onBack }: Props) {
  const m = getMaqom(id);
  const [step, setStep] = useState<Step>("learn");
  const [doors, setDoors] = useState<Door[]>([]);
  const [round, setRound] = useState(0);
  const [tried, setTried] = useState<MaqomId[]>([]);
  const [heard, setHeard] = useState<number[]>([]);

  function play(maqom: MaqomId) {
    const x = getMaqom(maqom);
    void playMelody(x.motif, x.step);
  }

  function openDoors() {
    setDoors(makeDoors(id));
    setRound(0);
    setTried([]);
    setHeard([]);
    setStep("doors");
  }

  function choose(option: MaqomId) {
    if (option !== id) {
      setTried((t) => [...t, option]);
      return;
    }
    void playCheer();
    if (round + 1 >= DOOR_ROUNDS) {
      onKey();
      setStep("won");
      return;
    }
    setRound(round + 1);
    setTried([]);
    setHeard([]);
  }

  return (
    <div
      className="flex w-full flex-col items-center gap-5 rounded-[2rem] p-5 text-white shadow-[0_8px_0_rgba(42,35,80,0.2)] sm:p-8"
      style={{ backgroundColor: m.color }}
    >
      <div className="flex w-full items-center justify-between">
        <button type="button" onClick={onBack} className="rounded-full bg-white/90 px-4 py-2 font-black text-ink">
          ← Xarita
        </button>
        <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-bold">{m.mood}</span>
      </div>
      <h2 className="text-center text-3xl font-black sm:text-4xl">
        {m.name}: {m.world}
      </h2>

      {step === "learn" && (
        <>
          <p className="max-w-xl text-center text-lg font-semibold">{m.story}</p>
          <button
            type="button"
            onClick={() => play(id)}
            className="flex items-center gap-2 rounded-full bg-white px-8 py-4 text-xl font-black text-ink shadow-[0_6px_0_rgba(0,0,0,0.2)] active:translate-y-1"
          >
            <SpeakerIcon className="h-7 w-7" /> {m.name} kuyini tinglash
          </button>
          <button
            type="button"
            onClick={openDoors}
            className="rounded-full bg-ink px-8 py-4 text-xl font-black text-white shadow-[0_6px_0_rgba(0,0,0,0.25)] active:translate-y-1"
          >
            Sehrli eshiklarga →
          </button>
        </>
      )}

      {step === "doors" && doors[round] && (
        <>
          <p className="text-center text-lg font-bold">
            {round + 1}/{DOOR_ROUNDS}: Uchta eshik ortida uchta kuy. Qaysi biri <b>{m.name}</b> olamidan? Har birini
            tinglang!
          </p>
          <div className="grid w-full grid-cols-3 gap-3">
            {doors[round].options.map((opt, i) => {
              const wrong = tried.includes(opt);
              return (
                <div key={opt} className={`flex flex-col items-center gap-2 ${wrong ? "opacity-40" : ""}`}>
                  <button
                    type="button"
                    onClick={() => {
                      play(opt);
                      setHeard((h) => (h.includes(i) ? h : [...h, i]));
                    }}
                    aria-label={`${i + 1}-eshikdagi kuyni tinglash`}
                    className="flex h-28 w-full flex-col items-center justify-center rounded-t-full border-4 border-white/80 bg-white/15 text-white sm:h-36"
                  >
                    <SpeakerIcon className="h-8 w-8" />
                    <span className="text-2xl font-black">{i + 1}</span>
                  </button>
                  <button
                    type="button"
                    disabled={wrong || !heard.includes(i)}
                    onClick={() => choose(opt)}
                    className="w-full rounded-full bg-white px-2 py-2 font-black text-ink disabled:opacity-50"
                  >
                    Shu!
                  </button>
                </div>
              );
            })}
          </div>
          <div aria-live="polite" className="min-h-16">
            {tried.length > 0 && (
              <div className="flex items-center gap-3 rounded-3xl bg-white/90 p-2 pr-4 text-ink">
                <Tanbur className="h-12 w-auto shrink-0" />
                <p className="font-bold">
                  Bu boshqa olam kuyi edi. Yuqoridagi {m.name} kuyini eslang — u {m.mood.toLowerCase()}.
                </p>
              </div>
            )}
          </div>
        </>
      )}

      {step === "won" && (
        <div className="flex flex-col items-center gap-4 text-center">
          <KeyIcon color={m.color} className="h-20 w-20" />
          <p className="text-2xl font-black">Siz {m.name} kalitini topdingiz!</p>
          <button
            type="button"
            onClick={onBack}
            className="rounded-full bg-white px-8 py-4 text-xl font-black text-ink shadow-[0_6px_0_rgba(0,0,0,0.2)] active:translate-y-1"
          >
            Xaritaga qaytish →
          </button>
        </div>
      )}
    </div>
  );
}
