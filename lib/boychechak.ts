import type { PitchLevel } from "@/lib/audio/sounds";

/** "Boychechak" ruhidagi sodda kuy: har bir nota — bitta gul */
export const MELODY: PitchLevel[] = ["past", "orta", "baland", "orta", "past", "baland", "orta", "baland"];

export const PITCH_LABELS: Record<PitchLevel, string> = {
  past: "Past",
  orta: "O‘rta",
  baland: "Baland",
};
