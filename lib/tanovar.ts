/**
 * Tanovar pazli bosqichlari. Kuylar — vaqtinchalik soddalashtirilgan parchalar;
 * musiqashunos-metodist haqiqiy «Tanovar» va «Munojot» jumlalarini tayyorlagach almashtiriladi.
 */
export type PuzzleLevel = { title: string; pieces: string[][] };

export const PUZZLE_LEVELS: PuzzleLevel[] = [
  {
    title: "Tanovar",
    pieces: [
      ["D4", "F4", "A4"],
      ["A4", "G4", "F4", "G4"],
      ["E4", "F4", "D4"],
      ["A3", "D4", "D4"],
    ],
  },
  {
    title: "Munojot",
    pieces: [
      ["E4", "G4", "A4"],
      ["B4", "C5", "B4", "A4"],
      ["G4", "A4", "F4"],
      ["E4", "F4", "E4", "D4"],
      ["E4", "E4"],
    ],
  },
  {
    title: "Tanovar (to‘liq)",
    pieces: [
      ["D4", "F4", "A4"],
      ["C5", "B4", "A4"],
      ["A4", "G4", "F4", "G4"],
      ["A4", "F4", "E4"],
      ["E4", "F4", "D4"],
      ["A3", "D4", "D4"],
    ],
  },
];

export const PIECE_COLORS = ["#cf3b45", "#eaa030", "#1f9e96", "#1e63b0", "#b5408a", "#4f9a3c"];

const ORDER = ["A3", "B3", "C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5"];
/** Notaning balandligi 0..1 oralig‘ida (rasmdagi nuqtalar uchun) */
export function noteHeight(note: string): number {
  const i = ORDER.indexOf(note);
  return i < 0 ? 0.5 : i / (ORDER.length - 1);
}
