type Props = { className?: string };

/** Nozik Nay — sehrli yo‘lko‘rsatuvchi */
export default function Nay({ className }: Props) {
  return (
    <svg viewBox="0 0 160 280" className={className} role="img" aria-label="Nozik Nay">
      {/* sehrli yulduzchalar */}
      <path d="M26 40 l5 11 l11 5 l-11 5 l-5 11 l-5-11 l-11-5 l11-5Z" fill="#eaa030" />
      <path d="M132 22 l3 7 l7 3 l-7 3 l-3 7 l-3-7 l-7-3 l7-3Z" fill="#1f9e96" />
      <path d="M138 120 l3 7 l7 3 l-7 3 l-3 7 l-3-7 l-7-3 l7-3Z" fill="#b5408a" />
      {/* nay tanasi */}
      <rect x="54" y="20" width="52" height="250" rx="26" fill="#d9a86a" />
      <rect x="60" y="20" width="12" height="250" rx="6" fill="#ecc790" />
      {/* naqshli halqalar */}
      <rect x="54" y="44" width="52" height="8" fill="#1e63b0" />
      <rect x="54" y="238" width="52" height="8" fill="#1e63b0" />
      {/* tovush teshiklari */}
      {[150, 172, 194, 216].map((y) => (
        <circle key={y} cx="80" cy={y} r="6" fill="#6b3615" />
      ))}
      {/* yuz */}
      <ellipse cx="68" cy="88" rx="5" ry="7" fill="#2a2350" />
      <ellipse cx="92" cy="88" rx="5" ry="7" fill="#2a2350" />
      <circle cx="70" cy="85" r="2" fill="#fff" />
      <circle cx="94" cy="85" r="2" fill="#fff" />
      <path d="M64 78 q4-5 8 0 M88 78 q4-5 8 0" fill="none" stroke="#2a2350" strokeWidth="2" strokeLinecap="round" />
      <path d="M72 106 Q80 114 88 106" fill="none" stroke="#2a2350" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="60" cy="102" r="5" fill="#cf3b45" opacity="0.35" />
      <circle cx="100" cy="102" r="5" fill="#cf3b45" opacity="0.35" />
      {/* kichik gul */}
      <circle cx="98" cy="30" r="9" fill="#cf3b45" />
      <circle cx="98" cy="30" r="4" fill="#eaa030" />
    </svg>
  );
}
