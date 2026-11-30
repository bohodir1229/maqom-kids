export type InstrumentId = "dutor" | "tanbur" | "gijjak" | "chang" | "nay" | "karnay";

export type Instrument = {
  id: InstrumentId;
  name: string;
  fact: string;
  color: string;
};

export const INSTRUMENTS: Instrument[] = [
  { id: "dutor", name: "Dutor", fact: "Ikki torli, yumshoq va iliq ovozli cholg‘u.", color: "var(--saffron)" },
  { id: "tanbur", name: "Tanbur", fact: "Uzun dastali, Shashmaqomning asosiy cholg‘usi.", color: "var(--pomegranate)" },
  { id: "gijjak", name: "G‘ijjak", fact: "Kamon bilan chalinadi, ovozi kuylaganday.", color: "var(--adras)" },
  { id: "chang", name: "Chang", fact: "Ko‘p torli, ikki kichik cho‘p bilan uriladi.", color: "var(--turquoise)" },
  { id: "nay", name: "Nay", fact: "Puflab chalinadi, ovozi shamolday mayin.", color: "var(--leaf)" },
  { id: "karnay", name: "Karnay", fact: "Juda uzun, bayramlarda baland jaranglaydi.", color: "var(--rishton)" },
];

export function getInstrument(id: InstrumentId): Instrument {
  const found = INSTRUMENTS.find((i) => i.id === id);
  if (!found) throw new Error(`Noma'lum cholg'u: ${id}`);
  return found;
}
