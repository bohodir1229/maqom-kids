import type { TrackId } from "@/lib/bastakor";
import InstrumentIcon from "@/components/instruments/InstrumentIcon";

export default function TrackIcon({ id, className = "h-12 w-12" }: { id: TrackId; className?: string }) {
  if (id === "dutor" || id === "nay" || id === "gijjak") return <InstrumentIcon id={id} className={className} />;
  if (id === "doira") {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="#b5408a" />
        <circle cx="32" cy="32" r="19" fill="#f6dfb2" />
        {[0, 60, 120, 180, 240, 300].map((d) => (
          <circle
            key={d}
            cx={(32 + Math.cos((d * Math.PI) / 180) * 26).toFixed(2)}
            cy={(32 + Math.sin((d * Math.PI) / 180) * 26).toFixed(2)}
            r="4"
            fill="#eaa030"
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="6" y="10" width="52" height="44" rx="8" fill="#2a2350" />
      {[14, 24, 34, 44].map((x, i) => (
        <rect key={x} x={x} y={46 - [20, 30, 14, 26][i]} width="6" height={[20, 30, 14, 26][i]} rx="2" fill="#1f9e96" />
      ))}
    </svg>
  );
}
