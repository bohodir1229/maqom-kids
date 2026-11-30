/**
 * Vaqtinchalik (sintez qilingan) cholg‘u tovushlari.
 * Haqiqiy studiya yozuvlari tayyor bo‘lganda shu fayl almashtiriladi.
 * Faqat brauzerda ishlaydi (Tone.js kerak bo‘lganda yuklanadi).
 */
import type { InstrumentId } from "@/lib/instruments";

type ToneModule = typeof import("tone");

let tonePromise: Promise<ToneModule> | null = null;
function loadTone(): Promise<ToneModule> {
  tonePromise ??= import("tone");
  return tonePromise;
}

/** iPhone va boshqa brauzerlarda ovozni yoqish uchun birinchi bosishda chaqiriladi */
export async function unlockAudio(): Promise<void> {
  const Tone = await loadTone();
  await Tone.start();
}

type Disposable = { dispose: () => unknown };
function cleanupLater(nodes: Disposable[], seconds: number) {
  window.setTimeout(() => nodes.forEach((n) => n.dispose()), seconds * 1000);
}

// Kichik "maqomona" kuy parchasi
const PHRASE = ["D4", "E4", "F4", "G4", "A4", "G4", "F4", "E4", "D4"];

const players: Record<InstrumentId, (Tone: ToneModule) => number> = {
  dutor(Tone) {
    const pluck = new Tone.PluckSynth({ dampening: 2200, resonance: 0.92 }).toDestination();
    const pluck2 = new Tone.PluckSynth({ dampening: 1800, resonance: 0.9 }).toDestination();
    pluck2.volume.value = -6;
    const now = Tone.now();
    const notes = ["D3", "F3", "G3", "A3", "G3", "F3", "E3", "D3"];
    notes.forEach((n, i) => {
      pluck.triggerAttack(n, now + i * 0.28);
      pluck2.triggerAttack(Tone.Frequency(n).transpose(7).toNote(), now + i * 0.28 + 0.02);
    });
    cleanupLater([pluck, pluck2], 4);
    return 2.6;
  },
  tanbur(Tone) {
    const pluck = new Tone.PluckSynth({ dampening: 4200, resonance: 0.97, attackNoise: 2 }).toDestination();
    const now = Tone.now();
    // tez-tez qayta chertish (tremolo) — tanburga xos
    ["A3", "A3", "A3", "A3", "C4", "C4", "D4", "D4", "D4", "D4", "C4", "A3"].forEach((n, i) => {
      pluck.triggerAttack(n, now + i * 0.17);
    });
    cleanupLater([pluck], 4);
    return 2.3;
  },
  gijjak(Tone) {
    const vibrato = new Tone.Vibrato(5.5, 0.18).toDestination();
    const filter = new Tone.Filter(1800, "lowpass").connect(vibrato);
    const synth = new Tone.Synth({
      oscillator: { type: "sawtooth" },
      envelope: { attack: 0.18, decay: 0.1, sustain: 0.8, release: 0.4 },
    }).connect(filter);
    synth.volume.value = -10;
    const now = Tone.now();
    ["D4", "F4", "E4", "D4"].forEach((n, i) => synth.triggerAttackRelease(n, 0.55, now + i * 0.6));
    cleanupLater([synth, filter, vibrato], 4);
    return 2.6;
  },
  chang(Tone) {
    const synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "triangle" },
      envelope: { attack: 0.002, decay: 0.6, sustain: 0, release: 0.8 },
    }).toDestination();
    synth.volume.value = -8;
    const now = Tone.now();
    PHRASE.map((n) => Tone.Frequency(n).transpose(12).toNote()).forEach((n, i) => {
      synth.triggerAttackRelease(n, 0.12, now + i * 0.13);
      synth.triggerAttackRelease(n, 0.12, now + i * 0.13 + 0.065);
    });
    cleanupLater([synth], 4);
    return 1.9;
  },
  nay(Tone) {
    const vibrato = new Tone.Vibrato(4.5, 0.12).toDestination();
    const synth = new Tone.Synth({
      oscillator: { type: "sine" },
      envelope: { attack: 0.12, decay: 0.1, sustain: 0.9, release: 0.5 },
    }).connect(vibrato);
    synth.volume.value = -6;
    // nafas shovqini
    const breathFilter = new Tone.Filter(2500, "bandpass").toDestination();
    const breath = new Tone.Noise("pink").connect(breathFilter);
    breath.volume.value = -32;
    const now = Tone.now();
    breath.start(now).stop(now + 2.4);
    ["A4", "C5", "D5", "C5", "A4"].forEach((n, i) => synth.triggerAttackRelease(n, 0.42, now + i * 0.48));
    cleanupLater([synth, vibrato, breath, breathFilter], 4);
    return 2.6;
  },
  karnay(Tone) {
    const filter = new Tone.Filter(900, "lowpass").toDestination();
    const synth = new Tone.Synth({
      oscillator: { type: "sawtooth" },
      envelope: { attack: 0.25, decay: 0.2, sustain: 0.9, release: 0.6 },
    }).connect(filter);
    synth.volume.value = -8;
    const now = Tone.now();
    synth.triggerAttackRelease("A2", 1.0, now);
    synth.triggerAttackRelease("D3", 1.2, now + 1.15);
    cleanupLater([synth, filter], 4);
    return 2.5;
  },
};

/** Cholg‘u ovozini chaladi va davomiyligini (soniya) qaytaradi */
export async function playInstrument(id: InstrumentId): Promise<number> {
  const Tone = await loadTone();
  await Tone.start();
  return players[id](Tone);
}

/** To‘g‘ri javobdagi yoqimli "jiring" */
export async function playCheer(): Promise<void> {
  const Tone = await loadTone();
  const synth = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: "triangle" },
    envelope: { attack: 0.005, decay: 0.3, sustain: 0, release: 0.4 },
  }).toDestination();
  synth.volume.value = -10;
  const now = Tone.now();
  ["C5", "E5", "G5", "C6"].forEach((n, i) => synth.triggerAttackRelease(n, 0.2, now + i * 0.09));
  cleanupLater([synth], 2);
}

export type DoiraHit = "bum" | "bak";

/** Doira zarbi: "bum" — markazga (past), "bak" — chetga (jarangdor) */
export async function playDoira(hit: DoiraHit): Promise<void> {
  const Tone = await loadTone();
  await Tone.start();
  const now = Tone.now();
  if (hit === "bum") {
    const drum = new Tone.MembraneSynth({
      pitchDecay: 0.05,
      octaves: 4,
      envelope: { attack: 0.001, decay: 0.45, sustain: 0, release: 0.2 },
    }).toDestination();
    drum.triggerAttackRelease("C2", 0.4, now);
    cleanupLater([drum], 1.5);
    return;
  }
  const rim = new Tone.MembraneSynth({
    pitchDecay: 0.01,
    octaves: 2,
    envelope: { attack: 0.001, decay: 0.12, sustain: 0, release: 0.1 },
  }).toDestination();
  rim.volume.value = -4;
  const rings = new Tone.MetalSynth({
    envelope: { attack: 0.001, decay: 0.25, release: 0.1 },
    harmonicity: 5.1,
    modulationIndex: 16,
    resonance: 5000,
    octaves: 1.2,
  }).toDestination();
  rings.volume.value = -22;
  rim.triggerAttackRelease("G4", 0.1, now);
  rings.triggerAttackRelease("C6", 0.2, now + 0.005);
  cleanupLater([rim, rings], 1.5);
}

export type PitchLevel = "past" | "orta" | "baland";

const PITCH_NOTES: Record<PitchLevel, string> = { past: "C4", orta: "G4", baland: "E5" };

/** Nayga o‘xshash yumshoq bitta nota: past, o‘rta yoki baland */
export async function playPitch(level: PitchLevel): Promise<void> {
  const Tone = await loadTone();
  await Tone.start();
  const vibrato = new Tone.Vibrato(4.5, 0.08).toDestination();
  const synth = new Tone.Synth({
    oscillator: { type: "triangle" },
    envelope: { attack: 0.05, decay: 0.1, sustain: 0.8, release: 0.4 },
  }).connect(vibrato);
  synth.volume.value = -6;
  synth.triggerAttackRelease(PITCH_NOTES[level], 0.7, Tone.now());
  cleanupLater([synth, vibrato], 2);
}

/** Lazgi uchun dutorga o‘xshash bitta nota */
export async function playPluck(note: string, volume = -4): Promise<void> {
  const Tone = await loadTone();
  const pluck = new Tone.PluckSynth({ dampening: 3000, resonance: 0.94 }).toDestination();
  pluck.volume.value = volume;
  pluck.triggerAttack(note, Tone.now());
  cleanupLater([pluck], 2);
}

/** Notalar ketma-ketligini nayga o‘xshash ovozda chaladi; davomiylikni (soniya) qaytaradi */
export async function playMelody(notes: string[], step = 0.36): Promise<number> {
  const Tone = await loadTone();
  await Tone.start();
  const vibrato = new Tone.Vibrato(4.5, 0.08).toDestination();
  const synth = new Tone.Synth({
    oscillator: { type: "triangle" },
    envelope: { attack: 0.04, decay: 0.1, sustain: 0.75, release: 0.3 },
  }).connect(vibrato);
  synth.volume.value = -6;
  const now = Tone.now();
  notes.forEach((n, i) => synth.triggerAttackRelease(n, step * 0.9, now + i * step));
  const total = notes.length * step;
  cleanupLater([synth, vibrato], total + 1.5);
  return total;
}
