/**
 * Shashmaqom Saltanati olamlari.
 * Kuy namunalari — vaqtinchalik soddalashtirilgan parchalar (haqiqiy maqom emas);
 * musiqashunos-metodist tayyorlagan yozuvlar bilan almashtiriladi.
 */
export type MaqomId = "buzruk" | "rost" | "navo" | "dugoh" | "segoh" | "iroq";

export type Maqom = {
  id: MaqomId;
  name: string;
  world: string;
  mood: string;
  story: string;
  color: string;
  motif: string[];
  step: number;
};

export const MAQOMS: Maqom[] = [
  {
    id: "buzruk",
    name: "Buzruk",
    world: "Ulug‘ tog‘lar saltanati",
    mood: "Ulug‘vor, salobatli",
    story: "Buzruk — Shashmaqomning birinchi maqomi. Uning kuylari baland tog‘lar kabi viqorli va salobatli.",
    color: "#2a2350",
    motif: ["D3", "F#3", "G3", "A3", "G3", "F#3", "E3", "D3"],
    step: 0.5,
  },
  {
    id: "rost",
    name: "Rost",
    world: "Quyoshli shahar",
    mood: "Yorug‘, quvnoq",
    story: "Rost — «to‘g‘ri, haqiqiy» degani. Uning olami quyosh charaqlagan shahar: hamma joy yorug‘ va ochiq.",
    color: "#eaa030",
    motif: ["G4", "A4", "B4", "C5", "D5", "C5", "B4", "G4"],
    step: 0.32,
  },
  {
    id: "navo",
    name: "Navo",
    world: "Sokin bog‘",
    mood: "Mayin, o‘ychan",
    story: "Navo — «ohang, kuy» degani. Uning olami sokin bog‘: gullar orasida shabada esadi, suv shildiraydi.",
    color: "#4f9a3c",
    motif: ["D4", "E4", "F4", "A4", "G4", "F4", "E4", "D4"],
    step: 0.45,
  },
  {
    id: "dugoh",
    name: "Dugoh",
    world: "Ikki daryo vodiysi",
    mood: "Sirli, mungli",
    story: "Dugoh — «ikkinchi o‘rin» degani. Uning olami ikki daryo qo‘shilgan vodiy: oqim goh tez, goh sekin.",
    color: "#1f9e96",
    motif: ["E4", "F4", "G4", "A4", "G4", "F4", "F4", "E4"],
    step: 0.4,
  },
  {
    id: "segoh",
    name: "Segoh",
    world: "Yulduzli tun",
    mood: "Hayajonli, o‘tli",
    story: "Segoh — «uchinchi o‘rin» degani. Uning olami yulduzli tun: osmon cheksiz, har yulduz o‘z qo‘shig‘ini aytadi.",
    color: "#b5408a",
    motif: ["B3", "C4", "D#4", "E4", "F#4", "E4", "D#4", "B3"],
    step: 0.38,
  },
  {
    id: "iroq",
    name: "Iroq",
    world: "Uzoq karvon yo‘li",
    mood: "Dramatik, kuchli",
    story: "Iroq — uzoq yurtlar haqida hikoya qiluvchi maqom. Uning olami cho‘l bo‘ylab ketayotgan karvon yo‘li.",
    color: "#cf3b45",
    motif: ["A3", "C4", "D4", "E4", "F4", "G#4", "A4", "E4"],
    step: 0.36,
  },
];

export function getMaqom(id: MaqomId): Maqom {
  const m = MAQOMS.find((x) => x.id === id);
  if (!m) throw new Error(`Noma'lum maqom: ${id}`);
  return m;
}

/** Har olamdagi "Sehrli eshik" savollari soni */
export const DOOR_ROUNDS = 2;
