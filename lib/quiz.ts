import { INSTRUMENTS, type InstrumentId } from "@/lib/instruments";

export type Round = { target: InstrumentId; options: InstrumentId[] };

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Har safar yangi tasodifiy savollar to‘plami (faqat bosilganda chaqiriladi) */
export function makeRounds(count: number, optionsPerRound = 3): Round[] {
  const ids = INSTRUMENTS.map((i) => i.id);
  return shuffle(ids)
    .slice(0, count)
    .map((target) => {
      const others = shuffle(ids.filter((id) => id !== target)).slice(0, optionsPerRound - 1);
      return { target, options: shuffle([target, ...others]) };
    });
}
