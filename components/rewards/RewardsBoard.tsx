"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { MEDALS, readRewards, serverRewards, subscribeRewards } from "@/lib/rewards";
import { INSTRUMENTS } from "@/lib/instruments";
import InstrumentIcon from "@/components/instruments/InstrumentIcon";
import MedalBadge from "./MedalBadge";

export default function RewardsBoard() {
  const rewards = useSyncExternalStore(subscribeRewards, readRewards, serverRewards);
  const total = rewards.medals.length + rewards.cards.length;

  return (
    <div className="flex w-full flex-col gap-10">
      <p className="rounded-3xl bg-white/80 p-4 text-center text-lg font-bold">
        {total === 0
          ? "Hali yutuq yo‘q. O‘yin o‘ynab, birinchi medalingizni oling!"
          : `Sizda ${rewards.medals.length} ta medal va ${rewards.cards.length} ta cholg‘u kartochkasi bor!`}
      </p>

      <section aria-labelledby="medals-title">
        <h2 id="medals-title" className="mb-4 text-center text-2xl font-black">Medallar</h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {MEDALS.map((m) => {
            const has = rewards.medals.includes(m.id);
            return (
              <li key={m.id}>
                <Link
                  href={m.href}
                  className={`flex h-full flex-col items-center gap-1 rounded-[2rem] border-4 bg-white p-4 text-center shadow-[0_6px_0_rgba(42,35,80,0.15)] transition hover:-translate-y-1 ${
                    has ? "border-saffron" : "border-white/70"
                  }`}
                >
                  <MedalBadge color={m.color} locked={!has} />
                  <span className={`text-lg font-black ${has ? "" : "opacity-50"}`}>{m.title}</span>
                  <span className="text-sm font-semibold opacity-70">
                    {has ? m.game : `«${m.game}» o‘yinini tugating`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="cards-title">
        <h2 id="cards-title" className="mb-4 text-center text-2xl font-black">Cholg‘u kartochkalari</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {INSTRUMENTS.map((inst) => {
            const has = rewards.cards.includes(inst.id);
            return (
              <li
                key={inst.id}
                className={`flex flex-col items-center gap-1 rounded-[2rem] border-4 p-3 text-center ${
                  has ? "border-white bg-white shadow-[0_6px_0_rgba(42,35,80,0.15)]" : "border-dashed border-ink/20"
                }`}
              >
                <span className={has ? "" : "opacity-20 grayscale"}>
                  <InstrumentIcon id={inst.id} className="h-20 w-20" />
                </span>
                <span className={`text-lg font-black ${has ? "" : "opacity-40"}`}>{has ? inst.name : "???"}</span>
                {has && <span className="text-xs font-semibold opacity-75">{inst.fact}</span>}
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-center font-semibold opacity-70">
          Kartochkalarni «Sehrli Cholg‘ular» o‘yinida yig‘ing.
        </p>
      </section>
    </div>
  );
}
