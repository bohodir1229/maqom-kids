"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import InstrumentIcon from "@/components/instruments/InstrumentIcon";
import Doiracha from "@/components/mascots/Doiracha";
import Flower from "@/components/games/Flower";
import LazgiDancer from "@/components/games/LazgiDancer";
import PieceArt from "@/components/games/PieceArt";
import KeyIcon from "@/components/shashmaqom/KeyIcon";
import TrackIcon from "@/components/bastakor/TrackIcon";
import { AGE_GROUPS, fitsAge, type AgeGroupId } from "@/lib/ageGroups";
import { readRewards, serverRewards, starsFor, subscribeRewards, type MedalId } from "@/lib/rewards";
import StarRow from "@/components/hero/StarRow";

type Game = {
  id: MedalId;
  href: string;
  title: string;
  subtitle: string;
  minAge: number;
  maxAge: number;
  color: string;
  art: ReactNode;
};

const ART = "h-20 w-20 sm:h-24 sm:w-24";

const GAMES: Game[] = [
  {
    id: "boychechak",
    href: "/boychechak",
    title: "Boychechakni uyg‘ot",
    subtitle: "Past va baland ovoz",
    minAge: 3,
    maxAge: 6,
    color: "var(--pomegranate)",
    art: <Flower open color="#ffffff" className={ART} />,
  },
  {
    id: "ritm",
    href: "/ritm",
    title: "Chitti gul",
    subtitle: "Doira zarblarini takrorla",
    minAge: 4,
    maxAge: 8,
    color: "var(--turquoise)",
    art: <Doiracha className={ART} />,
  },
  {
    id: "cholgular",
    href: "/cholgular",
    title: "Sehrli Cholg‘ular",
    subtitle: "Cholg‘uni ovozidan top",
    minAge: 5,
    maxAge: 10,
    color: "var(--adras)",
    art: <InstrumentIcon id="dutor" className={ART} />,
  },
  {
    id: "lazgi",
    href: "/lazgi",
    title: "Lazgi raqsi",
    subtitle: "Zarbni tut, raqs boshlansin",
    minAge: 7,
    maxAge: 12,
    color: "var(--saffron)",
    art: <LazgiDancer pose={1} className={ART} />,
  },
  {
    id: "tanovar",
    href: "/tanovar",
    title: "Tanovar pazli",
    subtitle: "Kuy bo‘laklarini ter",
    minAge: 8,
    maxAge: 12,
    color: "var(--rishton)",
    art: (
      <span className="flex h-16 w-20 items-center justify-center rounded-2xl bg-rishton sm:h-20 sm:w-24">
        <PieceArt
          notes={["D4", "F4", "A4", "G4"]}
          className="h-10 w-16 sm:h-12 sm:w-20"
        />
      </span>
    ),
  },
  {
    id: "shashmaqom",
    href: "/shashmaqom",
    title: "Shashmaqom Saltanati",
    subtitle: "Olti maqom kalitlari",
    minAge: 10,
    maxAge: 14,
    color: "var(--ink)",
    art: <KeyIcon color="#b5408a" className="h-16 w-16 sm:h-20 sm:w-20" />,
  },
  {
    id: "bastakor",
    href: "/bastakor",
    title: "Kichik Bastakor",
    subtitle: "O‘z miksingni yarat",
    minAge: 10,
    maxAge: 14,
    color: "var(--leaf)",
    art: <TrackIcon id="bit" className="h-16 w-16 sm:h-20 sm:w-20" />,
  },
];

// Tanlangan yosh filtri shu brauzerda eslab qolinadi (ixtiyoriy)
const KEY = "maqom-kids-age";
const listeners = new Set<() => void>();
function readAge(): AgeGroupId {
  try {
    const v = window.localStorage.getItem(KEY);
    return AGE_GROUPS.some((g) => g.id === v) ? (v as AgeGroupId) : "all";
  } catch {
    return "all";
  }
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
function chooseAge(id: AgeGroupId) {
  try {
    window.localStorage.setItem(KEY, id);
  } catch {
    /* saqlab bo‘lmasa ham filtr ishlaydi */
  }
  listeners.forEach((l) => l());
}

export default function GameList() {
  const age = useSyncExternalStore(
    subscribe,
    readAge,
    () => "all" as AgeGroupId,
  );
  const group = AGE_GROUPS.find((g) => g.id === age) ?? AGE_GROUPS[0];
  const shown = GAMES.filter((g) => fitsAge(g, group));
  const rewards = useSyncExternalStore(subscribeRewards, readRewards, serverRewards);

  return (
    <section
      aria-labelledby="games-title"
      className="flex w-full flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 id="games-title" className="text-3xl font-black sm:text-4xl">
          O‘yinlar
        </h1>
        <div
          role="group"
          aria-label="Yosh bo‘yicha saralash"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
        >
          {AGE_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={g.id === age}
              onClick={() => chooseAge(g.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-black transition sm:text-base ${
                g.id === age
                  ? "bg-ink text-white"
                  : "bg-white text-ink shadow-sm hover:-translate-y-0.5"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {shown.map((g, i) => {
          const featured = i === 0;
          // Birinchi o‘yin keng; telefonda oxirgisi yolg‘iz qolmasin
          const lonely =
            !featured && i === shown.length - 1 && (shown.length - 1) % 2 === 1;
          return (
            <li
              key={g.href}
              className={
                featured
                  ? "col-span-2"
                  : lonely
                    ? "col-span-2 lg:col-span-1"
                    : ""
              }
            >
              <Link
                href={g.href}
                style={{ backgroundColor: g.color }}
                className={`group relative flex h-full items-center gap-2 overflow-hidden rounded-[1.75rem] px-3 pb-4 pt-5 text-white ${
                  featured
                    ? "flex-row gap-4 px-5 text-left sm:gap-6 sm:px-8"
                    : "flex-col text-center"
                } shadow-[0_6px_0_rgba(42,35,80,0.25)] transition hover:-translate-y-1 active:translate-y-1 active:shadow-[0_2px_0_rgba(42,35,80,0.25)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron`}
              >
                <span
                  aria-hidden="true"
                  className="tile-pattern pointer-events-none absolute inset-0 opacity-15"
                />
                <span className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-cream shadow-inner transition group-hover:scale-105 sm:h-32 sm:w-32">
                  {g.art}
                </span>
                <span
                  className={`relative flex flex-1 flex-col gap-2 ${featured ? "items-start" : "items-center"}`}
                >
                  <span
                    className={`font-black leading-tight ${featured ? "text-2xl sm:text-4xl" : "text-lg sm:text-xl"}`}
                  >
                    {g.title}
                  </span>
                  <span
                    className={`font-semibold leading-snug opacity-90 ${featured ? "text-base sm:text-xl" : "text-sm"}`}
                  >
                    {g.subtitle}
                  </span>
                  <span className={`mt-auto flex flex-wrap items-center gap-2 ${featured ? "" : "justify-center"}`}>
                    <StarRow count={starsFor(rewards, g.id)} className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span className="rounded-full bg-white/25 px-3 py-0.5 text-xs font-black sm:text-sm">
                      {g.minAge}–{g.maxAge} yosh
                    </span>
                  </span>
                </span>
                {featured && (
                  <span
                    aria-hidden="true"
                    className="relative hidden text-5xl font-black sm:block"
                  >
                    ▶
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
