type Props = { className?: string };

/** Donishmand Tanbur — ustoz va tarixchi */
export default function Tanbur({ className }: Props) {
  return (
    <svg viewBox="0 0 200 260" className={className} role="img" aria-label="Donishmand Tanbur">
      {/* uzun dasta (bo‘yin) */}
      <rect x="92" y="14" width="16" height="130" rx="8" fill="#8a4b22" />
      {[34, 52, 70, 88, 106, 124].map((y) => (
        <rect key={y} x="90" y={y} width="20" height="3" rx="1.5" fill="#f3e4c6" />
      ))}
      {/* quloqlar (bosh qism) */}
      <rect x="84" y="6" width="32" height="18" rx="8" fill="#6b3615" />
      <circle cx="80" cy="15" r="5" fill="#eaa030" />
      <circle cx="120" cy="15" r="5" fill="#eaa030" />
      {/* nok shaklidagi tana */}
      <path d="M100 132 C150 132 168 180 160 212 C152 244 48 244 40 212 C32 180 50 132 100 132Z" fill="#c26a2e" />
      <path d="M100 146 C140 146 152 184 146 208 C140 232 60 232 54 208 C48 184 60 146 100 146Z" fill="#e08a45" />
      {/* doppi */}
      <path d="M70 148 Q100 118 130 148 Z" fill="#2a2350" />
      <path d="M78 146 l6-8 l6 8 l6-8 l6 8 l6-8 l6 8 l6-8 l4 8" fill="none" stroke="#f3e4c6" strokeWidth="2.5" />
      {/* ko‘zoynak va ko‘zlar */}
      <circle cx="84" cy="176" r="11" fill="#fff" stroke="#2a2350" strokeWidth="3" />
      <circle cx="116" cy="176" r="11" fill="#fff" stroke="#2a2350" strokeWidth="3" />
      <line x1="95" y1="176" x2="105" y2="176" stroke="#2a2350" strokeWidth="3" />
      <circle cx="86" cy="178" r="4.5" fill="#2a2350" />
      <circle cx="118" cy="178" r="4.5" fill="#2a2350" />
      {/* soqol va tabassum */}
      <path d="M76 200 Q100 236 124 200 Q112 210 100 210 Q88 210 76 200Z" fill="#fbf4e6" />
      <path d="M90 202 Q100 210 110 202" fill="none" stroke="#2a2350" strokeWidth="3" strokeLinecap="round" />
      <circle cx="70" cy="196" r="5" fill="#cf3b45" opacity="0.35" />
      <circle cx="130" cy="196" r="5" fill="#cf3b45" opacity="0.35" />
    </svg>
  );
}
