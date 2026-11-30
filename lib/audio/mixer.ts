/**
 * Kichik Bastakor uchun 5 yo‘lakli mikser (Tone.js).
 * Har yo‘lak alohida kanalda — yoqish/o‘chirish faqat ovozni yopadi, ritm buzilmaydi.
 */
import type { Base, TrackId } from "@/lib/bastakor";
import { STEPS } from "@/lib/bastakor";

type ToneModule = typeof import("tone");

export type Mixer = {
  start: () => void;
  stop: () => void;
  setMuted: (track: TrackId, muted: boolean) => void;
  dispose: () => void;
};

const DOIRA_BUM = new Set([0, 6, 8]);
const DOIRA_BAK = new Set([3, 4, 10, 12, 14]);

export async function createMixer(base: Base, muted: Record<TrackId, boolean>, onStep: (i: number) => void): Promise<Mixer> {
  const Tone: ToneModule = await import("tone");
  await Tone.start();
  const transport = Tone.getTransport();
  const draw = Tone.getDraw();
  transport.bpm.value = base.bpm;

  const channels = {} as Record<TrackId, InstanceType<ToneModule["Channel"]>>;
  (["doira", "dutor", "nay", "gijjak", "bit"] as TrackId[]).forEach((t) => {
    channels[t] = new Tone.Channel({ volume: -4, mute: muted[t] }).toDestination();
  });

  // Doira
  const bum = new Tone.MembraneSynth({ pitchDecay: 0.05, octaves: 4, envelope: { attack: 0.001, decay: 0.4, sustain: 0 } }).connect(channels.doira);
  const bak = new Tone.MembraneSynth({ pitchDecay: 0.01, octaves: 2, envelope: { attack: 0.001, decay: 0.1, sustain: 0 } }).connect(channels.doira);
  bak.volume.value = -6;
  // Dutor
  const dutor = new Tone.PluckSynth({ dampening: 2000, resonance: 0.9 }).connect(channels.dutor);
  // Nay
  const nayVib = new Tone.Vibrato(4.5, 0.1).connect(channels.nay);
  const nay = new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.08, decay: 0.1, sustain: 0.8, release: 0.3 } }).connect(nayVib);
  nay.volume.value = -4;
  // G'ijjak
  const gFilter = new Tone.Filter(1600, "lowpass").connect(channels.gijjak);
  const gVib = new Tone.Vibrato(5.5, 0.15).connect(gFilter);
  const gijjak = new Tone.Synth({ oscillator: { type: "sawtooth" }, envelope: { attack: 0.3, decay: 0.2, sustain: 0.7, release: 0.6 } }).connect(gVib);
  gijjak.volume.value = -16;
  // Elektron bit
  const kick = new Tone.MembraneSynth({ pitchDecay: 0.03, octaves: 6, envelope: { attack: 0.001, decay: 0.3, sustain: 0 } }).connect(channels.bit);
  const hat = new Tone.NoiseSynth({ noise: { type: "white" }, envelope: { attack: 0.001, decay: 0.05, sustain: 0 } }).connect(channels.bit);
  hat.volume.value = -22;

  const steps = Array.from({ length: STEPS }, (_, i) => i);
  const seq = new Tone.Sequence(
    (time, i) => {
      if (DOIRA_BUM.has(i)) bum.triggerAttackRelease("C2", "8n", time);
      if (DOIRA_BAK.has(i)) bak.triggerAttackRelease("G4", "16n", time);
      if (i % 4 === 0) dutor.triggerAttack(base.root, time);
      if (i % 4 === 2) dutor.triggerAttack(base.fifth, time);
      if (i % 2 === 0) nay.triggerAttackRelease(base.melody[i / 2], "8n", time);
      if (i === 0) gijjak.triggerAttackRelease(base.pads[0], "1n", time);
      if (i === 8) gijjak.triggerAttackRelease(base.pads[1], "1n", time);
      if (i % 4 === 0) kick.triggerAttackRelease("C1", "8n", time);
      if (i % 2 === 1) hat.triggerAttackRelease("16n", time);
      draw.schedule(() => onStep(i), time);
    },
    steps,
    "8n",
  );

  seq.start(0);

  const nodes = [seq, bum, bak, dutor, nayVib, nay, gFilter, gVib, gijjak, kick, hat, ...Object.values(channels)];

  return {
    start() {
      transport.position = 0;
      transport.start("+0.05");
    },
    stop() {
      transport.stop();
      draw.cancel(0);
      onStep(-1);
    },
    setMuted(track, m) {
      channels[track].mute = m;
    },
    dispose() {
      transport.stop();
      transport.cancel();
      nodes.forEach((n) => n.dispose());
    },
  };
}
