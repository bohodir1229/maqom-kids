type Props = { pose: number; className?: string };

const ARMS = [
  { l: -40, r: 40 },
  { l: -120, r: 20 },
  { l: -20, r: 120 },
  { l: -140, r: 140 },
];

/** Xorazmcha kiyimdagi raqqosa (multfilm uslubida) */
export default function LazgiDancer({ pose, className = "h-64 w-auto" }: Props) {
  const arms = ARMS[pose % ARMS.length];
  const sway = pose % 2 === 0 ? -6 : 6;
  return (
    <svg viewBox="0 0 200 260" className={className} role="img" aria-label="Lazgi raqqosasi">
      <g transform={`rotate(${sway} 100 200)`} style={{ transition: "transform 0.15s" }}>
        {/* xonatlas ko'ylak */}
        <path d="M78 84 H122 L150 230 H50 Z" fill="#b5408a" />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${70 - i * 6} ${130 + i * 26} q15 -10 30 0 q15 10 30 0 q15 -10 30 0`}
            fill="none"
            stroke={i % 2 ? "#eaa030" : "#1f9e96"}
            strokeWidth="6"
          />
        ))}
        <path d="M50 230 H150 L156 244 H44 Z" fill="#cf3b45" />
        {/* qo'llar */}
        <g transform={`rotate(${arms.l} 84 92)`} style={{ transition: "transform 0.15s" }}>
          <rect x="34" y="86" width="52" height="12" rx="6" fill="#f2c39b" />
          <circle cx="34" cy="92" r="8" fill="#f2c39b" />
        </g>
        <g transform={`rotate(${arms.r} 116 92)`} style={{ transition: "transform 0.15s" }}>
          <rect x="114" y="86" width="52" height="12" rx="6" fill="#f2c39b" />
          <circle cx="166" cy="92" r="8" fill="#f2c39b" />
        </g>
        {/* bosh */}
        <circle cx="100" cy="58" r="28" fill="#f2c39b" />
        <path d="M72 56 Q72 26 100 26 Q128 26 128 56 Q122 40 100 40 Q78 40 72 56Z" fill="#2a2350" />
        {/* do'ppi va sochpopuk */}
        <path d="M78 34 Q100 12 122 34 Z" fill="#cf3b45" />
        <circle cx="100" cy="20" r="5" fill="#eaa030" />
        <path d="M74 60 Q66 100 72 120" fill="none" stroke="#2a2350" strokeWidth="6" strokeLinecap="round" />
        <path d="M126 60 Q134 100 128 120" fill="none" stroke="#2a2350" strokeWidth="6" strokeLinecap="round" />
        {/* yuz */}
        <circle cx="90" cy="60" r="3.5" fill="#2a2350" />
        <circle cx="110" cy="60" r="3.5" fill="#2a2350" />
        <path d="M92 72 Q100 78 108 72" fill="none" stroke="#2a2350" strokeWidth="3" strokeLinecap="round" />
        <circle cx="84" cy="68" r="4" fill="#cf3b45" opacity="0.3" />
        <circle cx="116" cy="68" r="4" fill="#cf3b45" opacity="0.3" />
      </g>
    </svg>
  );
}
