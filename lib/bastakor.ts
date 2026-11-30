/** Kichik Bastakor: ovoz yo‘laklari va kuy asoslari (vaqtinchalik sintez qilingan) */

export type TrackId = "doira" | "dutor" | "nay" | "gijjak" | "bit";
export type BaseId = "oynasin" | "lazgi" | "rost";

export const TRACKS: { id: TrackId; name: string; color: string }[] = [
  { id: "doira", name: "Doira", color: "#b5408a" },
  { id: "dutor", name: "Dutor", color: "#eaa030" },
  { id: "nay", name: "Nay", color: "#4f9a3c" },
  { id: "gijjak", name: "G‘ijjak", color: "#cf3b45" },
  { id: "bit", name: "Elektron bit", color: "#1e63b0" },
];

export type Base = {
  id: BaseId;
  name: string;
  bpm: number;
  root: string;
  fifth: string;
  melody: string[];
  pads: [string, string];
};

export const BASES: Base[] = [
  {
    id: "oynasin",
    name: "O‘ynasin",
    bpm: 112,
    root: "D2",
    fifth: "A2",
    melody: ["D4", "F4", "G4", "A4", "G4", "F4", "E4", "D4"],
    pads: ["D4", "C4"],
  },
  {
    id: "lazgi",
    name: "Lazgi",
    bpm: 132,
    root: "A2",
    fifth: "E3",
    melody: ["A4", "A4", "G4", "F4", "E4", "F4", "G4", "E4"],
    pads: ["A3", "G3"],
  },
  {
    id: "rost",
    name: "Rost",
    bpm: 92,
    root: "G2",
    fifth: "D3",
    melody: ["G4", "A4", "B4", "C5", "D5", "C5", "B4", "A4"],
    pads: ["G3", "A3"],
  },
];

export function getBase(id: BaseId): Base {
  const b = BASES.find((x) => x.id === id);
  if (!b) throw new Error(`Noma'lum asos: ${id}`);
  return b;
}

export const STEPS = 16;
