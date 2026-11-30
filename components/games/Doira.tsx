import type { DoiraHit } from "@/lib/audio/sounds";

type Props = {
  active: DoiraHit | null;
  disabled: boolean;
  onHit: (hit: DoiraHit) => void;
};

const JINGLES = Array.from({ length: 12 }, (_, i) => (i * 30 * Math.PI) / 180);

/** Katta doira: markaz — "bum", chet — "bak" */
export default function Doira({ active, disabled, onHit }: Props) {
  return (
    <div className="relative aspect-square w-full max-w-[22rem] select-none">
      <svg viewBox="0 0 320 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="160" cy="160" r="152" fill={active === "bak" ? "#eaa030" : "#b5408a"} />
        {JINGLES.map((a, i) => (
          <circle
            key={i}
            cx={(160 + Math.cos(a) * 138).toFixed(2)}
            cy={(160 + Math.sin(a) * 138).toFixed(2)}
            r="9"
            fill="#f6c453"
            stroke="#8a5a12"
            strokeWidth="2"
          />
        ))}
        <circle cx="160" cy="160" r="118" fill="#8f2f6b" opacity="0.35" />
        <circle cx="160" cy="160" r="92" fill={active === "bum" ? "#fff3c4" : "#f6dfb2"} />
        <circle cx="160" cy="160" r="92" fill="none" stroke="#e7c98e" strokeWidth="6" strokeDasharray="5 9" />
        <text x="160" y="172" textAnchor="middle" fontSize="38" fontWeight="900" fill="#2a2350">
          BUM
        </text>
        <text x="160" y="46" textAnchor="middle" fontSize="26" fontWeight="900" fill="#fff">
          BAK
        </text>
      </svg>
      {/* chet — bak */}
      <button
        type="button"
        disabled={disabled}
        onPointerDown={() => onHit("bak")}
        aria-label="Bak — doira cheti"
        className="absolute inset-0 rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron disabled:cursor-not-allowed"
      />
      {/* markaz — bum */}
      <button
        type="button"
        disabled={disabled}
        onPointerDown={() => onHit("bum")}
        aria-label="Bum — doira markazi"
        className={`absolute inset-[21%] rounded-full transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron disabled:cursor-not-allowed ${
          active === "bum" ? "scale-95" : ""
        }`}
      />
    </div>
  );
}
