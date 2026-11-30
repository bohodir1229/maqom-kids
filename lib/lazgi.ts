/** Lazgi: sekin boshlanib, asta tezlashadigan raqs */

/** Har bosqich: zarblar orasidagi vaqt (ms) va zarblar soni */
export const LAZGI_STAGES = [
  { gap: 900, beats: 8, name: "Sekin kirish" },
  { gap: 750, beats: 8, name: "Raqs boshlandi" },
  { gap: 620, beats: 8, name: "Tezlashyapti" },
  { gap: 520, beats: 8, name: "Qizg‘in" },
  { gap: 440, beats: 8, name: "Avj!" },
];

/** Lazgi ruhidagi qisqa kuy parchasi (har zarbga bitta nota) */
export const LAZGI_PHRASE = ["A4", "A4", "G4", "F4", "E4", "F4", "G4", "E4"];

/** Zarbni "o‘z vaqtida" deb hisoblash oralig‘i (ms) */
export const HIT_WINDOW = 200;

/** Ketma-ket shuncha o‘tkazib yuborilsa, temp sekinlashadi */
export const SLOW_DOWN_AFTER = 4;
