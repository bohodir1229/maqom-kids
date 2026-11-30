"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import HeroArt from "./HeroArt";
import { readHero, serverHero, subscribeHero } from "@/lib/hero";
import { readRewards, serverRewards, subscribeRewards, totalStars } from "@/lib/rewards";

/** Sarlavhadagi kichik qahramon va jami yulduzlar */
export default function HeroBadge() {
  const hero = useSyncExternalStore(subscribeHero, readHero, serverHero);
  const r = useSyncExternalStore(subscribeRewards, readRewards, serverRewards);
  return (
    <Link
      href="/qahramon"
      aria-label={`Mening qahramonim, ${totalStars(r)} yulduz`}
      className="flex items-center gap-1 rounded-full bg-white py-1 pl-1 pr-4 text-lg font-black shadow-[0_4px_0_rgba(42,35,80,0.15)] transition hover:-translate-y-0.5"
    >
      <span className="flex h-10 w-10 items-start justify-center overflow-hidden rounded-full bg-cream-deep">
        <HeroArt hero={hero} className="h-20 w-16 shrink-0" />
      </span>
      <span className="text-saffron">★</span>
      {totalStars(r)}
    </Link>
  );
}
