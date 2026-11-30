import type { Instrument } from "@/lib/instruments";
import InstrumentIcon from "./InstrumentIcon";

type Props = {
  instrument: Instrument;
  onClick: () => void;
  state?: "idle" | "playing" | "correct" | "dim";
  showName?: boolean;
  label?: string;
};

export default function InstrumentCard({ instrument, onClick, state = "idle", showName = true, label }: Props) {
  const ring =
    state === "correct"
      ? "border-saffron scale-105"
      : state === "playing"
        ? "border-white animate-pulse"
        : "border-white/70";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? instrument.name}
      className={`flex min-h-40 flex-col items-center justify-center gap-1 rounded-[1.75rem] border-4 bg-white p-3 shadow-[0_6px_0_rgba(42,35,80,0.2)] transition active:translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron ${ring} ${
        state === "dim" ? "opacity-45" : "hover:-translate-y-1"
      }`}
      style={{ backgroundColor: state === "correct" ? instrument.color : undefined }}
    >
      <span className="rounded-full p-1" style={{ backgroundColor: state === "correct" ? "transparent" : "var(--cream)" }}>
        <InstrumentIcon id={instrument.id} className="h-24 w-24 sm:h-28 sm:w-28" />
      </span>
      {showName && (
        <span className={`text-xl font-black ${state === "correct" ? "text-white" : ""}`}>{instrument.name}</span>
      )}
    </button>
  );
}
