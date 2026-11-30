import type { DoiraHit } from "@/lib/audio/sounds";

/** Bosqichlar soni va boshlang‘ich zanjir uzunligi */
export const LEVELS = 5;
export const START_LENGTH = 2;

/** Temp: zarblar orasidagi vaqt (millisekund). Sekindan tezga. */
export const TEMPOS = [850, 720, 620, 540, 470];

/** Ufar usulidan olingan boshlanish: bum, bak — keyin zanjir uzayadi */
const USUL_START: DoiraHit[] = ["bum", "bak"];

export function startChain(): DoiraHit[] {
  return [...USUL_START];
}

export function extendChain(chain: DoiraHit[]): DoiraHit[] {
  const next: DoiraHit = Math.random() < 0.5 ? "bum" : "bak";
  return [...chain, next];
}
