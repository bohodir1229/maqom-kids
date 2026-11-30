/** Saqlangan mikslar — faqat shu brauzerda */
import { BASES, TRACKS, type BaseId, type TrackId } from "@/lib/bastakor";

export type SavedMix = { id: string; title: string; base: BaseId; on: TrackId[] };

const KEY = "maqom-kids-mixes";
const MAX = 12;
const EMPTY: SavedMix[] = [];
let cache: SavedMix[] | null = null;
let cacheRaw: string | null = null;
const listeners = new Set<() => void>();

function valid(m: Partial<SavedMix>): m is SavedMix {
  return (
    typeof m.id === "string" &&
    typeof m.title === "string" &&
    BASES.some((b) => b.id === m.base) &&
    Array.isArray(m.on) &&
    m.on.every((t) => TRACKS.some((x) => x.id === t))
  );
}

export function readMixes(): SavedMix[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cache ?? EMPTY;
  }
  if (cache && raw === cacheRaw) return cache;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cache = Array.isArray(parsed) ? (parsed as Partial<SavedMix>[]).filter(valid) : [];
  } catch {
    cache = [];
  }
  cacheRaw = raw;
  return cache;
}

export const serverMixes = () => EMPTY;

export function subscribeMixes(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function write(next: SavedMix[]) {
  const raw = JSON.stringify(next);
  cache = next;
  cacheRaw = raw;
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    /* saqlab bo‘lmasa ham davom etadi */
  }
  listeners.forEach((l) => l());
}

export function saveMix(base: BaseId, on: TrackId[]): SavedMix {
  const cur = readMixes();
  const n = cur.length ? Math.max(...cur.map((m) => Number(m.title.replace(/\D/g, "")) || 0)) + 1 : 1;
  const mix: SavedMix = { id: `${Date.now()}`, title: `Mening miksim ${n}`, base, on };
  write([mix, ...cur].slice(0, MAX));
  return mix;
}

export function deleteMix(id: string) {
  write(readMixes().filter((m) => m.id !== id));
}
