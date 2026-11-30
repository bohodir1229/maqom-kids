import Link from "next/link";
import InstrumentIcon from "@/components/instruments/InstrumentIcon";
import Doiracha from "@/components/mascots/Doiracha";
import Flower from "@/components/games/Flower";
import LazgiDancer from "@/components/games/LazgiDancer";
import PieceArt from "@/components/games/PieceArt";
import KeyIcon from "@/components/shashmaqom/KeyIcon";
import TrackIcon from "@/components/bastakor/TrackIcon";
import type { ReactNode } from "react";

type Game = {
  href: string;
  title: string;
  subtitle: string;
  color: string;
  art: ReactNode;
};

const GAMES: Game[] = [
  {
    href: "/boychechak",
    title: "Boychechakni uyg‘ot",
    subtitle: "Past va baland ovozni toping! · 3–6 yosh · Bepul",
    color: "bg-pomegranate",
    art: (
      <span className="shrink-0 rounded-full bg-cream p-2">
        <Flower open color="#ffffff" className="h-14 w-14 sm:h-16 sm:w-16" />
      </span>
    ),
  },
  {
    href: "/cholgular",
    title: "Sehrli Cholg‘ular",
    subtitle: "Cholg‘uni ovozidan toping! · 5–10 yosh · Bepul",
    color: "bg-adras",
    art: (
      <span className="flex shrink-0 -space-x-6">
        <span className="rounded-full bg-cream p-1"><InstrumentIcon id="dutor" className="h-14 w-14 sm:h-16 sm:w-16" /></span>
        <span className="rounded-full bg-cream p-1"><InstrumentIcon id="nay" className="h-14 w-14 sm:h-16 sm:w-16" /></span>
      </span>
    ),
  },
  {
    href: "/ritm",
    title: "Chitti gul: Ritm zanjiri",
    subtitle: "Doira zarblarini takrorlang! · 4–8 yosh · Bepul",
    color: "bg-turquoise",
    art: (
      <span className="shrink-0 rounded-full bg-cream p-2">
        <Doiracha className="h-14 w-14 sm:h-16 sm:w-16" />
      </span>
    ),
  },
  {
    href: "/lazgi",
    title: "Lazgi sehrli raqsi",
    subtitle: "Zarbni tuting, qiz raqsga tushadi! · 7–12 yosh · Bepul",
    color: "bg-saffron",
    art: (
      <span className="shrink-0 rounded-full bg-cream p-1">
        <LazgiDancer pose={1} className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" />
      </span>
    ),
  },
  {
    href: "/tanovar",
    title: "Tanovar pazli",
    subtitle: "Kuy bo‘laklarini tartib bilan tering! · 8–12 yosh · Bepul",
    color: "bg-rishton",
    art: (
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-pomegranate sm:h-[4.5rem] sm:w-[4.5rem]">
        <PieceArt notes={["D4", "F4", "A4", "G4"]} className="h-10 w-14" />
      </span>
    ),
  },
  {
    href: "/shashmaqom",
    title: "Shashmaqom Saltanati",
    subtitle: "Olti maqom olamida kalitlarni toping! · 10–14 yosh · Bepul",
    color: "bg-ink",
    art: (
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cream sm:h-[4.5rem] sm:w-[4.5rem]">
        <KeyIcon color="#b5408a" className="h-11 w-11" />
      </span>
    ),
  },
  {
    href: "/bastakor",
    title: "Kichik Bastakor",
    subtitle: "O‘z etno-miksingizni yarating! · 10–14 yosh · Bepul",
    color: "bg-turquoise",
    art: (
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cream sm:h-[4.5rem] sm:w-[4.5rem]">
        <TrackIcon id="bit" className="h-11 w-11" />
      </span>
    ),
  },
];

export default function GameList() {
  return (
    <section aria-labelledby="games-title" className="w-full">
      <h2 id="games-title" className="mb-5 text-center text-2xl font-black sm:text-3xl">
        O‘yinlar
      </h2>
      <div className="flex flex-col gap-5">
        {GAMES.map((g) => (
          <Link
            key={g.href}
            href={g.href}
            className={`mx-auto flex w-full max-w-2xl items-center gap-4 rounded-[2rem] border-4 border-white/70 ${g.color} p-5 text-white shadow-[0_8px_0_rgba(42,35,80,0.25)] transition hover:-translate-y-1 active:translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron`}
          >
            {g.art}
            <span className="flex flex-col">
              <span className="text-xl font-black sm:text-2xl">{g.title}</span>
              <span className="text-sm font-semibold opacity-90 sm:text-base">{g.subtitle}</span>
            </span>
            <span className="ml-auto text-3xl font-black sm:text-4xl" aria-hidden="true">▶</span>
          </Link>
        ))}
      </div>
      <p className="mt-4 text-center font-semibold opacity-70">Boshqa o‘yinlar tez orada qo‘shiladi.</p>
    </section>
  );
}
