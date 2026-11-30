import Link from "next/link";
import IkatBand from "@/components/home/IkatBand";
import Rosette from "@/components/home/Rosette";
import MascotTrio from "@/components/home/MascotTrio";
import AgePicker from "@/components/home/AgePicker";
import GameList from "@/components/home/GameList";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <IkatBand />

      {/* fon bezaklari (so‘zana gullari) */}
      <Rosette className="pointer-events-none absolute -left-10 top-24 h-40 w-40 opacity-20" color="#cf3b45" />
      <Rosette className="pointer-events-none absolute -right-8 top-72 h-32 w-32 opacity-20" color="#1e63b0" />
      <Rosette className="pointer-events-none absolute -left-6 bottom-28 h-28 w-28 opacity-20" color="#1f9e96" />

      <header className="relative mx-auto flex w-full max-w-5xl items-center justify-between px-4 pt-5">
        <div className="flex items-center gap-2">
          <Rosette className="h-10 w-10" color="#b5408a" />
          <span className="text-2xl font-black tracking-tight">
            Maqom <span className="text-pomegranate">Kids</span>
          </span>
        </div>
        <Link
          href="/yutuqlar"
          className="rounded-full bg-white px-4 py-2 text-lg font-black shadow-[0_4px_0_rgba(42,35,80,0.15)] transition hover:-translate-y-0.5"
        >
          <span className="text-saffron">★</span> Yutuqlarim
        </Link>
      </header>

      <main className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center gap-10 px-4 py-8">
        <section className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-[2rem] font-black leading-tight sm:text-6xl">
            Milliy musiqa olamiga
            <br />
            <span className="text-rishton">xush kelibsiz!</span>
          </h1>
          <p className="max-w-2xl px-2 text-base sm:text-lg font-semibold opacity-80 sm:text-xl">
            Cholg‘ular, xalq kuylari va Shashmaqom sirlarini o‘yin orqali kashf eting.
          </p>
          <MascotTrio />
        </section>

        <AgePicker />
        <GameList />
      </main>

      <footer className="relative flex flex-col items-center gap-2 px-4 pb-4 text-center text-sm font-semibold">
        <Link href="/kabinet" className="rounded-full bg-white px-4 py-2 font-black shadow-sm">
          Ota-onalar kabineti
        </Link>
        <span className="opacity-70">Bolalardan ism yoki rasm so‘ralmaydi.</span>
      </footer>
      <IkatBand flip />
    </div>
  );
}
