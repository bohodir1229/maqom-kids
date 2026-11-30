/**
 * Yutuqlar (medallar va cholg‘u kartochkalari) faqat shu brauzerda saqlanadi.
 * Boladan hech qanday shaxsiy ma'lumot so‘ralmaydi.
 * Keyinchalik ota-ona kabineti qo‘shilganda bazaga ko‘chiriladi.
 */
import { INSTRUMENTS, type InstrumentId } from "@/lib/instruments";
import { MAQOMS, type MaqomId } from "@/lib/maqoms";

export type MedalId = "cholgular" | "ritm" | "boychechak" | "lazgi" | "tanovar" | "shashmaqom" | "bastakor";

export type Medal = { id: MedalId; title: string; game: string; href: string; color: string };

export const MEDALS: Medal[] = [
  { id: "boychechak", title: "Bahor medali", game: "Boychechakni uyg‘ot", href: "/boychechak", color: "#cf3b45" },
  { id: "cholgular", title: "Cholg‘u bilimdoni", game: "Sehrli Cholg‘ular", href: "/cholgular", color: "#b5408a" },
  { id: "ritm", title: "Ritm medali", game: "Chitti gul: Ritm zanjiri", href: "/ritm", color: "#1f9e96" },
  { id: "lazgi", title: "Lazgi medali", game: "Lazgi sehrli raqsi", href: "/lazgi", color: "#eaa030" },
  { id: "tanovar", title: "Kuy ustasi", game: "Tanovar pazli", href: "/tanovar", color: "#1e63b0" },
  { id: "shashmaqom", title: "Saltanat toji", game: "Shashmaqom Saltanati", href: "/shashmaqom", color: "#2a2350" },
  { id: "bastakor", title: "Bastakor medali", game: "Kichik Bastakor", href: "/bastakor", color: "#1f9e96" },
];

export type Rewards = { medals: MedalId[]; cards: InstrumentId[]; keys: MaqomId[] };

const KEY = "maqom-kids-rewards";
const EMPTY: Rewards = { medals: [], cards: [], keys: [] };

let cache: Rewards | null = null;
let cacheRaw: string | null = null;
const listeners = new Set<() => void>();

export function isMedal(v: unknown): v is MedalId {
  return MEDALS.some((m) => m.id === v);
}
export function isCard(v: unknown): v is InstrumentId {
  return INSTRUMENTS.some((i) => i.id === v);
}
export function isKey(v: unknown): v is MaqomId {
  return MAQOMS.some((m) => m.id === v);
}

export function readRewards(): Rewards {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cache ?? EMPTY;
  }
  if (cache && raw === cacheRaw) return cache;
  try {
    const parsed = raw ? (JSON.parse(raw) as Partial<Rewards>) : {};
    cache = {
      medals: Array.isArray(parsed.medals) ? parsed.medals.filter(isMedal) : [],
      cards: Array.isArray(parsed.cards) ? parsed.cards.filter(isCard) : [],
      keys: Array.isArray(parsed.keys) ? parsed.keys.filter(isKey) : [],
    };
  } catch {
    cache = EMPTY;
  }
  cacheRaw = raw;
  return cache;
}

export function subscribeRewards(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export const serverRewards = () => EMPTY;

function save(next: Rewards) {
  const raw = JSON.stringify(next);
  cache = next;
  cacheRaw = raw;
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    /* saqlab bo‘lmasa ham o‘yin davom etadi */
  }
  listeners.forEach((l) => l());
}

export function awardMedal(id: MedalId) {
  const cur = readRewards();
  if (cur.medals.includes(id)) return;
  save({ ...cur, medals: [...cur.medals, id] });
}

export function awardCards(ids: InstrumentId[]) {
  const cur = readRewards();
  const fresh = ids.filter((id) => !cur.cards.includes(id));
  if (fresh.length === 0) return;
  save({ ...cur, cards: [...cur.cards, ...fresh] });
}

export function awardKey(id: MaqomId) {
  const cur = readRewards();
  if (cur.keys.includes(id)) return;
  const keys = [...cur.keys, id];
  const medals: MedalId[] =
    keys.length === MAQOMS.length && !cur.medals.includes("shashmaqom") ? [...cur.medals, "shashmaqom"] : cur.medals;
  save({ ...cur, keys, medals });
}
