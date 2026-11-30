export type AgeGroupId = "all" | "3-6" | "7-10" | "11-14";

export type AgeGroup = { id: AgeGroupId; label: string; min: number; max: number };

/** Ixtiyoriy filtr: hech narsa tanlanmasa barcha o‘yinlar ko‘rinadi. */
export const AGE_GROUPS: AgeGroup[] = [
  { id: "all", label: "Hammasi", min: 0, max: 99 },
  { id: "3-6", label: "3–6 yosh", min: 3, max: 6 },
  { id: "7-10", label: "7–10 yosh", min: 7, max: 10 },
  { id: "11-14", label: "11–14 yosh", min: 11, max: 14 },
];

/** O‘yin yosh oralig‘i guruh bilan kesishadimi */
export function fitsAge(game: { minAge: number; maxAge: number }, group: AgeGroup): boolean {
  return game.minAge <= group.max && game.maxAge >= group.min;
}
