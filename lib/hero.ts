/**
 * Bolaning qahramoni: faqat multfilm rasm (shaxsiy ma'lumot emas).
 * Buyumlar yulduz yig‘ilgan sari ochiladi — hech narsa sarflanmaydi.
 */
export type HeroKind = "qiz" | "bola";
export type Skin = "s1" | "s2" | "s3";
export type HatId = "doppi" | "gul" | "zar" | "toj";
export type OutfitId = "oq" | "atlas" | "adras" | "chopon";
export type ItemId = "yoq" | "doira" | "nay" | "dutor";

export type Hero = { kind: HeroKind; skin: Skin; hat: HatId; outfit: OutfitId; item: ItemId };

export type Choice<T extends string> = { id: T; name: string; need: number };

export const SKINS: Record<Skin, string> = { s1: "#f6d3b3", s2: "#e3ad84", s3: "#b97a52" };

export const HATS: Choice<HatId>[] = [
  { id: "doppi", name: "Chust do‘ppi", need: 0 },
  { id: "gul", name: "Gulli do‘ppi", need: 3 },
  { id: "zar", name: "Zarli do‘ppi", need: 8 },
  { id: "toj", name: "Shoh toji", need: 15 },
];

export const OUTFITS: Choice<OutfitId>[] = [
  { id: "oq", name: "Oq ko‘ylak", need: 0 },
  { id: "atlas", name: "Atlas", need: 4 },
  { id: "adras", name: "Adras", need: 10 },
  { id: "chopon", name: "Zarli chopon", need: 18 },
];

export const ITEMS: Choice<ItemId>[] = [
  { id: "yoq", name: "Bo‘sh qo‘l", need: 0 },
  { id: "doira", name: "Doira", need: 6 },
  { id: "nay", name: "Nay", need: 12 },
  { id: "dutor", name: "Dutor", need: 20 },
];

export const DEFAULT_HERO: Hero = { kind: "qiz", skin: "s1", hat: "doppi", outfit: "oq", item: "yoq" };

const KEY = "maqom-kids-hero";
const listeners = new Set<() => void>();
let cacheRaw: string | null | undefined;
let cache: Hero = DEFAULT_HERO;

function pick<T extends string>(list: readonly T[], v: unknown, fallback: T): T {
  return list.includes(v as T) ? (v as T) : fallback;
}

export function readHero(): Hero {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const v = raw ? (JSON.parse(raw) as Partial<Hero>) : {};
    cache = {
      kind: pick(["qiz", "bola"], v.kind, DEFAULT_HERO.kind),
      skin: pick(["s1", "s2", "s3"], v.skin, DEFAULT_HERO.skin),
      hat: pick(HATS.map((h) => h.id), v.hat, DEFAULT_HERO.hat),
      outfit: pick(OUTFITS.map((o) => o.id), v.outfit, DEFAULT_HERO.outfit),
      item: pick(ITEMS.map((i) => i.id), v.item, DEFAULT_HERO.item),
    };
  } catch {
    cache = DEFAULT_HERO;
  }
  return cache;
}

export function saveHero(next: Hero) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* saqlab bo‘lmasa ham o‘yin davom etadi */
  }
  listeners.forEach((l) => l());
}

export function subscribeHero(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export const serverHero = () => DEFAULT_HERO;
