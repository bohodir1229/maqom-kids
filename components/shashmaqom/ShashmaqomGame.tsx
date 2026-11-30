"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import EarnedStars from "@/components/hero/EarnedStars";
import { unlockAudio } from "@/lib/audio/sounds";
import { MAQOMS, type MaqomId } from "@/lib/maqoms";
import { awardKey, readRewards, serverRewards, subscribeRewards } from "@/lib/rewards";
import MaqomMap from "./MaqomMap";
import MaqomWorld from "./MaqomWorld";
import KeyIcon from "./KeyIcon";
import Tanbur from "@/components/mascots/Tanbur";
import MedalBadge from "@/components/rewards/MedalBadge";

export default function ShashmaqomGame() {
  const rewards = useSyncExternalStore(subscribeRewards, readRewards, serverRewards);
  const [current, setCurrent] = useState<MaqomId | null>(null);

  async function open(id: MaqomId) {
    await unlockAudio();
    setCurrent(id);
  }

  if (current) {
    return (
      <MaqomWorld
        key={current}
        id={current}
        onKey={() => awardKey(current)}
        onBack={() => setCurrent(null)}
      />
    );
  }

  const all = rewards.keys.length === MAQOMS.length;
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex w-full items-center gap-3 rounded-[2rem] bg-white/80 p-4">
        <Tanbur className="h-20 w-auto shrink-0" />
        <p className="text-lg font-bold">
          {all
            ? "Barakalla! Siz Shashmaqomning oltita maqomi kalitini yig‘dingiz. Saltanat toji sizniki!"
            : "Men Donishmand Tanburman. Shashmaqom — oltita maqomdan iborat saltanat. Har bir olamga kirib, kalitni toping!"}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Maqom kalitlari">
        {MAQOMS.map((m) => (
          <KeyIcon key={m.id} color={m.color} faded={!rewards.keys.includes(m.id)} className="h-9 w-9" />
        ))}
        <span className="ml-2 font-black">
          {rewards.keys.length}/{MAQOMS.length}
        </span>
      </div>

      <MaqomMap keys={rewards.keys} onOpen={(id) => void open(id)} />

      {all && (
        <div className="flex flex-col items-center gap-3">
          <EarnedStars game="shashmaqom" />
          <div className="flex flex-col items-center rounded-3xl border-4 border-saffron bg-white px-8 py-4">
            <MedalBadge color="#2a2350" />
            <span className="text-lg font-black">Saltanat toji</span>
          </div>
          <Link
            href="/yutuqlar"
            className="rounded-full bg-saffron px-8 py-4 text-xl font-black text-white shadow-[0_6px_0_rgba(42,35,80,0.3)]"
          >
            ★ Yutuqlarim
          </Link>
        </div>
      )}
    </div>
  );
}
