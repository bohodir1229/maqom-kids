/** Bola profili uchun umumiy sozlamalar (serverda ham, brauzerda ham ishlaydi). */
export type AvatarId = "tanbur" | "doiracha" | "nay" | "dutor" | "chang" | "karnay";

export const AVATARS: { id: AvatarId; label: string; color: string }[] = [
  { id: "tanbur", label: "Tanbur", color: "#e08a45" },
  { id: "doiracha", label: "Doiracha", color: "#b5408a" },
  { id: "nay", label: "Nay", color: "#4f9a3c" },
  { id: "dutor", label: "Dutor", color: "#eaa030" },
  { id: "chang", label: "Chang", color: "#1f9e96" },
  { id: "karnay", label: "Karnay", color: "#1e63b0" },
];

export function isAvatar(v: unknown): v is AvatarId {
  return AVATARS.some((a) => a.id === v);
}

/** Kunlik o'yin vaqti variantlari (daqiqa). */
export const LIMIT_OPTIONS = [15, 30, 45, 60, 90] as const;
export const MAX_CHILDREN = 4;
export const NICK_MAX = 20;

/** O'zbekiston vaqti bo'yicha bugungi sana: "2026-11-30". */
export function todayTashkent(d: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tashkent" }).format(d);
}

/** Oxirgi n kunning sanalari (eng eskisidan bugungacha). */
export function lastDays(n: number, now: Date = new Date()): string[] {
  return Array.from({ length: n }, (_, i) => todayTashkent(new Date(now.getTime() - (n - 1 - i) * 86_400_000)));
}
