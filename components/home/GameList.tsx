import Link from "next/link";
import InstrumentIcon from "@/components/instruments/InstrumentIcon";

export default function GameList() {
  return (
    <section aria-labelledby="games-title" className="w-full">
      <h2 id="games-title" className="mb-5 text-center text-2xl font-black sm:text-3xl">
        O‘yinlar
      </h2>
      <Link
        href="/cholgular"
        className="mx-auto flex max-w-2xl items-center gap-4 rounded-[2rem] border-4 border-white/70 bg-adras p-5 text-white shadow-[0_8px_0_rgba(42,35,80,0.25)] transition hover:-translate-y-1 active:translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron"
      >
        <span className="flex shrink-0 -space-x-6">
          <span className="rounded-full bg-cream p-1"><InstrumentIcon id="dutor" className="h-16 w-16" /></span>
          <span className="rounded-full bg-cream p-1"><InstrumentIcon id="nay" className="h-16 w-16" /></span>
        </span>
        <span className="flex flex-col">
          <span className="text-2xl font-black">Sehrli Cholg‘ular</span>
          <span className="font-semibold opacity-90">Cholg‘uni ovozidan toping! · 5–10 yosh · Bepul</span>
        </span>
        <span className="ml-auto text-4xl font-black" aria-hidden="true">▶</span>
      </Link>
      <p className="mt-4 text-center font-semibold opacity-70">Boshqa o‘yinlar tez orada qo‘shiladi.</p>
    </section>
  );
}
