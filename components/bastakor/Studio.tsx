"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import EarnedStars from "@/components/hero/EarnedStars";
import { BASES, STEPS, TRACKS, getBase, type BaseId, type TrackId } from "@/lib/bastakor";
import { createMixer, type Mixer } from "@/lib/audio/mixer";
import { deleteMix, readMixes, saveMix, serverMixes, subscribeMixes, type SavedMix } from "@/lib/mixes";
import { awardMedal } from "@/lib/rewards";
import TrackIcon from "./TrackIcon";
import Doiracha from "@/components/mascots/Doiracha";

type Muted = Record<TrackId, boolean>;
const ALL_OFF: Muted = { doira: true, dutor: true, nay: true, gijjak: true, bit: true };

export default function Studio() {
  const mixes = useSyncExternalStore(subscribeMixes, readMixes, serverMixes);
  const [base, setBase] = useState<BaseId>("oynasin");
  const [muted, setMuted] = useState<Muted>({ ...ALL_OFF, doira: false, dutor: false });
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(-1);
  const [justSaved, setJustSaved] = useState<string | null>(null);
  const mixer = useRef<Mixer | null>(null);

  useEffect(() => () => mixer.current?.dispose(), []);

  async function startWith(b: BaseId, m: Muted) {
    mixer.current?.dispose();
    mixer.current = await createMixer(getBase(b), m, setStep);
    mixer.current.start();
    setPlaying(true);
  }

  function stop() {
    mixer.current?.stop();
    mixer.current?.dispose();
    mixer.current = null;
    setPlaying(false);
    setStep(-1);
  }

  function toggle(t: TrackId) {
    const next = { ...muted, [t]: !muted[t] };
    setMuted(next);
    mixer.current?.setMuted(t, next[t]);
    setJustSaved(null);
  }

  function chooseBase(b: BaseId) {
    setBase(b);
    setJustSaved(null);
    if (playing) void startWith(b, muted);
  }

  function save() {
    const on = TRACKS.map((t) => t.id).filter((t) => !muted[t]);
    const mix = saveMix(base, on);
    awardMedal("bastakor");
    setJustSaved(mix.title);
  }

  function load(mix: SavedMix) {
    const m: Muted = { ...ALL_OFF };
    mix.on.forEach((t) => (m[t] = false));
    setBase(mix.base);
    setMuted(m);
    setJustSaved(null);
    void startWith(mix.base, m);
  }

  const onCount = TRACKS.filter((t) => !muted[t.id]).length;

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex items-center gap-3 rounded-[2rem] bg-white/80 p-4">
        <Doiracha className="h-16 w-auto shrink-0" />
        <p className="font-bold sm:text-lg">
          Bugun siz bastakorsiz! Kuy asosini tanlang, cholg‘ularni yoqib-o‘chirib, o‘z miksingizni yarating.
        </p>
      </div>

      <section aria-labelledby="base-title">
        <h2 id="base-title" className="mb-2 text-xl font-black">1. Kuy asosi</h2>
        <div className="grid grid-cols-3 gap-3">
          {BASES.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={base === b.id}
              onClick={() => chooseBase(b.id)}
              className={`rounded-2xl border-4 px-2 py-3 text-lg font-black transition ${
                base === b.id ? "border-saffron bg-ink text-white" : "border-white bg-white"
              }`}
            >
              {b.name}
              <span className="block text-xs font-semibold opacity-70">{b.bpm} zarb/daq</span>
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="tracks-title">
        <h2 id="tracks-title" className="mb-2 text-xl font-black">2. Ovoz yo‘laklari</h2>
        <ul className="flex flex-col gap-3">
          {TRACKS.map((t) => {
            const on = !muted[t.id];
            return (
              <li key={t.id}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => toggle(t.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border-4 p-2 pr-4 text-left transition ${
                    on ? "border-white text-white shadow-[0_5px_0_rgba(42,35,80,0.2)]" : "border-ink/10 bg-white/60"
                  }`}
                  style={{ backgroundColor: on ? t.color : undefined }}
                >
                  <span className={`rounded-xl bg-cream p-1 ${on ? "" : "opacity-50 grayscale"}`}>
                    <TrackIcon id={t.id} />
                  </span>
                  <span className="flex-1 text-lg font-black">{t.name}</span>
                  <span className="hidden gap-1 sm:flex" aria-hidden="true">
                    {Array.from({ length: STEPS }, (_, i) => (
                      <span
                        key={i}
                        className={`h-3 w-3 rounded-full ${
                          on && i === step ? "bg-white" : on ? "bg-white/30" : "bg-ink/10"
                        }`}
                      />
                    ))}
                  </span>
                  <span
                    className={`relative h-8 w-14 shrink-0 rounded-full transition ${on ? "bg-white/40" : "bg-ink/20"}`}
                    aria-hidden="true"
                  >
                    <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition ${on ? "left-7" : "left-1"}`} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {playing ? (
          <button
            type="button"
            onClick={stop}
            className="rounded-full bg-ink px-10 py-4 text-2xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] active:translate-y-1"
          >
            ■ To‘xtatish
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void startWith(base, muted)}
            className="rounded-full bg-pomegranate px-10 py-4 text-2xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] active:translate-y-1"
          >
            ▶ Chalish
          </button>
        )}
        <button
          type="button"
          disabled={onCount === 0}
          onClick={save}
          className="rounded-full bg-turquoise px-8 py-4 text-xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)] active:translate-y-1 disabled:opacity-40"
        >
          ★ Saqlash
        </button>
      </div>

      <div aria-live="polite" className="min-h-8 text-center text-lg font-black text-leaf">
        {justSaved && (
          <>
            «{justSaved}» saqlandi! Sizga{" "}
            <Link href="/yutuqlar" className="underline">
              Bastakor medali
            </Link>{" "}
            berildi.
          </>
        )}
      </div>
      {justSaved && <EarnedStars game="bastakor" />}

      <section aria-labelledby="saved-title">
        <h2 id="saved-title" className="mb-2 text-xl font-black">Mening mikslarim</h2>
        {mixes.length === 0 ? (
          <p className="rounded-2xl bg-white/60 p-4 text-center font-semibold opacity-70">
            Hali saqlangan miks yo‘q. Birinchisini yarating!
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {mixes.map((mx) => (
              <li key={mx.id} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                <span className="flex-1">
                  <span className="block font-black">{mx.title}</span>
                  <span className="text-sm font-semibold opacity-70">
                    {getBase(mx.base).name} · {mx.on.map((t) => TRACKS.find((x) => x.id === t)?.name).join(", ")}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => load(mx)}
                  className="rounded-full bg-pomegranate px-4 py-2 font-black text-white"
                >
                  ▶ Tinglash
                </button>
                <button
                  type="button"
                  onClick={() => deleteMix(mx.id)}
                  aria-label={`${mx.title}ni o‘chirish`}
                  className="rounded-full bg-cream px-3 py-2 font-black"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
