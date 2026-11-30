"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readRewards, serverRewards, starsFor, subscribeRewards, totalStars, type MedalId } from "@/lib/rewards";
import { HATS, ITEMS, OUTFITS } from "@/lib/hero";
import StarRow from "./StarRow";

/** O‘yin oxirida: shu o‘yindagi yulduzlar va keyingi sovg‘agacha nechta qolgani. */
export default function EarnedStars({ game }: { game: MedalId }) {
  const r = useSyncExternalStore(subscribeRewards, readRewards, serverRewards);
  const total = totalStars(r);
  const next = [...HATS, ...OUTFITS, ...ITEMS].filter((c) => c.need > total).sort((a, b) => a.need - b.need)[0];
  return (
    <div className="flex flex-col items-center gap-2 rounded-3xl bg-white px-6 py-4 shadow-sm">
      <StarRow count={starsFor(r, game)} className="h-10 w-10" />
      <p className="font-bold">
        Jami: <span className="text-saffron">★ {total}</span>
        {next ? ` · “${next.name}” uchun yana ${next.need - total} ta yulduz` : " · Hamma sovg‘alar ochildi!"}
      </p>
      <Link href="/qahramon" className="font-black text-rishton underline">
        Qahramonimni bezash →
      </Link>
    </div>
  );
}
