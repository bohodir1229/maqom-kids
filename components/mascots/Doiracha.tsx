type Props = { className?: string };

const rings = Array.from({ length: 10 }, (_, i) => (i * 36 * Math.PI) / 180);

/** Sho‘x Doiracha — ritm murabbiyi */
export default function Doiracha({ className }: Props) {
  return (
    <svg viewBox="0 0 220 220" className={className} role="img" aria-label="Sho‘x Doiracha">
      {/* qo‘llar */}
      <path d="M30 120 Q6 96 16 70" fill="none" stroke="#c26a2e" strokeWidth="9" strokeLinecap="round" />
      <path d="M190 120 Q214 96 204 70" fill="none" stroke="#c26a2e" strokeWidth="9" strokeLinecap="round" />
      <circle cx="16" cy="66" r="9" fill="#e08a45" />
      <circle cx="204" cy="66" r="9" fill="#e08a45" />
      {/* gardish (chambarak) */}
      <circle cx="110" cy="116" r="86" fill="#b5408a" />
      {rings.map((a, i) => (
        <circle
          key={i}
          cx={(110 + Math.cos(a) * 86).toFixed(2)}
          cy={(116 + Math.sin(a) * 86).toFixed(2)}
          r="8"
          fill="#eaa030"
          stroke="#8a5a12"
          strokeWidth="2"
        />
      ))}
      {/* teri */}
      <circle cx="110" cy="116" r="72" fill="#f6dfb2" />
      <circle cx="110" cy="116" r="72" fill="none" stroke="#e7c98e" strokeWidth="5" strokeDasharray="4 8" />
      {/* ko‘zlar (biri qisilgan — sho‘x) */}
      <circle cx="86" cy="104" r="9" fill="#2a2350" />
      <circle cx="89" cy="101" r="3" fill="#fff" />
      <path d="M124 104 Q134 94 144 104" fill="none" stroke="#2a2350" strokeWidth="5" strokeLinecap="round" />
      {/* katta tabassum */}
      <path d="M82 130 Q110 166 138 130 Z" fill="#cf3b45" />
      <path d="M96 150 Q110 158 124 150" fill="none" stroke="#f9a8b0" strokeWidth="5" strokeLinecap="round" />
      <circle cx="72" cy="128" r="7" fill="#cf3b45" opacity="0.3" />
      <circle cx="148" cy="128" r="7" fill="#cf3b45" opacity="0.3" />
    </svg>
  );
}
