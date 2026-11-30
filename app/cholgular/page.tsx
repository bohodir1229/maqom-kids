import type { Metadata } from "next";
import Link from "next/link";
import IkatBand from "@/components/home/IkatBand";
import SehrliCholgular from "@/components/games/SehrliCholgular";

export const metadata: Metadata = {
  title: "Sehrli Cholg‘ular — Maqom Kids",
  description: "Cholg‘uni ovozidan topish o‘yini",
};

export default function CholgularPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <IkatBand />
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 pt-4">
        <Link
          href="/"
          aria-label="Orqaga"
          className="whitespace-nowrap rounded-full bg-white px-4 py-2 text-lg font-black shadow-sm"
        >
          ← <span className="hidden sm:inline">Orqaga</span>
        </Link>
        <h1 className="text-center text-2xl font-black sm:text-3xl">Sehrli Cholg‘ular</h1>
        <span className="w-12 sm:w-28" aria-hidden="true" />
      </header>
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-4 py-6">
        <SehrliCholgular />
      </main>
      <IkatBand flip />
    </div>
  );
}
