/**
 * Shu qurilmada qaysi bola o'ynayotgani (faqat taxallus va id — shaxsiy ma'lumot emas).
 */
export type ActiveChild = { id: string; nickname: string; avatar: string };

const KEY = "maqom-kids-active-child";
const listeners = new Set<() => void>();
let cacheRaw: string | null = null;
let cache: ActiveChild | null = null;

export function readActiveChild(): ActiveChild | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return null;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const v: unknown = raw ? JSON.parse(raw) : null;
    cache =
      v && typeof v === "object" && "id" in v && "nickname" in v && "avatar" in v &&
      typeof v.id === "string" && typeof v.nickname === "string" && typeof v.avatar === "string"
        ? { id: v.id, nickname: v.nickname, avatar: v.avatar }
        : null;
  } catch {
    cache = null;
  }
  return cache;
}

export function setActiveChild(child: ActiveChild | null) {
  try {
    if (child) localStorage.setItem(KEY, JSON.stringify(child));
    else localStorage.removeItem(KEY);
  } catch {
    /* brauzer xotirasi yopiq bo'lsa — jim */
  }
  listeners.forEach((l) => l());
}

export function subscribeActiveChild(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export const serverActiveChild = () => null;
