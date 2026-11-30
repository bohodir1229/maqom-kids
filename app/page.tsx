import Link from "next/link";
import IkatBand from "@/components/home/IkatBand";
import Rosette from "@/components/home/Rosette";
import GameList from "@/components/home/GameList";
import HeroBadge from "@/components/hero/HeroBadge";
import Tanbur from "@/components/mascots/Tanbur";
import Doiracha from "@/components/mascots/Doiracha";
import Nay from "@/components/mascots/Nay";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <IkatBand />

      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 pt-4">
        <Link href="/" className="flex items-center gap-2">
          <Rosette className="h-9 w-9 shrink-0" color="#b5408a" />
          <span className="text-xl sm:text-2xl font-black tracking-tight">
            Maqom <span className="text-pomegranate">Kids</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/yutuqlar"
            aria-label="Yutuqlarim"
            className="flex h-12 items-center gap-1 whitespace-nowrap rounded-full bg-white px-3 text-lg font-black shadow-[0_4px_0_rgba(42,35,80,0.15)] transition hover:-translate-y-0.5 sm:px-4"
          >
            <MedalIcon />
            <span className="hidden sm:inline">Yutuqlarim</span>
          </Link>
          <HeroBadge />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-5">
        <GameList />

        <section className="flex items-center gap-4 rounded-[2rem] bg-white/70 p-4 sm:p-5">
          <div className="flex shrink-0 items-end -space-x-3" aria-hidden="true">
            <Tanbur className="h-16 w-auto animate-bob-slow sm:h-20" />
            <Doiracha className="h-14 w-auto animate-bob sm:h-16" />
            <Nay className="h-16 w-auto animate-bob-late sm:h-20" />
          </div>
          <p className="text-sm font-bold leading-snug sm:text-lg">
            Donishmand Tanbur, Sho‘x Doiracha va Nozik Nay sizni milliy musiqa olamiga taklif qiladi!
          </p>
        </section>
      </main>

      <footer className="flex flex-col items-center gap-2 px-4 pb-4 text-center text-sm font-semibold">
        <Link href="/kabinet" className="rounded-full bg-white px-4 py-2 font-black shadow-sm">
          Ota-onalar kabineti
        </Link>
        <span className="opacity-70">Bolalardan ism yoki rasm so‘ralmaydi.</span>
      </footer>
      <IkatBand flip />
    </div>
  );
}

function MedalIcon() {
  return (
    <svg viewBox="0 0 64 80" className="h-7 w-6" aria-hidden="true">
      <path d="M18 0 L32 28 L46 0 Z" fill="#cf3b45" />
      <circle cx="32" cy="50" r="24" fill="#eaa030" stroke="#c9851f" strokeWidth="4" />
      <circle cx="32" cy="50" r="8" fill="#fff6d8" />
    </svg>
  );
}
