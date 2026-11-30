import type { Metadata } from "next";
import Link from "next/link";
import IkatBand from "@/components/home/IkatBand";
import ShashmaqomGame from "@/components/shashmaqom/ShashmaqomGame";

export const metadata: Metadata = {
  title: "Shashmaqom Saltanati — Maqom Kids",
  description: "Olti maqom olamlari bo‘ylab sarguzasht",
};

export default function ShashmaqomPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <IkatBand />
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 pt-4">
        <Link
          href="/"
          aria-label="Orqaga"
          className="whitespace-nowrap rounded-full bg-white px-4 py-2 text-lg font-black shadow-sm"
        >
          ← <span className="hidden sm:inline">Orqaga</span>
        </Link>
        <h1 className="text-center text-2xl font-black sm:text-3xl">Shashmaqom Saltanati</h1>
        <span className="w-12 sm:w-28" aria-hidden="true" />
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-4 py-6">
        <ShashmaqomGame />
      </main>
      <IkatBand flip />
    </div>
  );
}
