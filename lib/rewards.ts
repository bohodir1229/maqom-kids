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

/** Har o‘yinda yig‘ilgan yulduzlar (0–3). Jazo yo‘q: har tugatish +1 yulduz. */
export type Stars = Partial<Record<MedalId, number>>;
export const MAX_STARS = 3;

export type Rewards = { medals: MedalId[]; cards: InstrumentId[]; keys: MaqomId[]; stars: Stars };

const KEY = "maqom-kids-rewards";
const EMPTY: Rewards = { medals: [], cards: [], keys: [], stars: {} };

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

function cleanStars(v: unknown): Stars {
  const out: Stars = {};
  if (!v || typeof v !== "object") return out;
  for (const [k, n] of Object.entries(v)) {
    if (isMedal(k) && typeof n === "number") out[k] = Math.max(0, Math.min(MAX_STARS, Math.floor(n)));
  }
  return out;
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
      stars: cleanStars(parsed.stars),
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

/** O‘yin tugaganda chaqiriladi: medal (birinchi marta) va +1 yulduz (3 tagacha). */
export function awardMedal(id: MedalId) {
  const cur = readRewards();
  const have = cur.stars[id] ?? 0;
  const medals = cur.medals.includes(id) ? cur.medals : [...cur.medals, id];
  if (medals === cur.medals && have >= MAX_STARS) return;
  save({ ...cur, medals, stars: { ...cur.stars, [id]: Math.min(MAX_STARS, have + 1) } });
}

/** O‘yin bo‘yicha yulduzlar. Shashmaqomda har 2 kalit = 1 yulduz. */
export function starsFor(r: Rewards, id: MedalId): number {
  if (id === "shashmaqom") return Math.min(MAX_STARS, Math.floor(r.keys.length / 2));
  return r.stars[id] ?? 0;
}

export function totalStars(r: Rewards): number {
  return MEDALS.reduce((sum, m) => sum + starsFor(r, m.id), 0);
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
