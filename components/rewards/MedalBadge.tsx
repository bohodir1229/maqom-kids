type Props = { color: string; locked?: boolean; className?: string };

/** Milliy naqshli medal; qulflangan bo‘lsa kulrang soya */
export default function MedalBadge({ color, locked = false, className = "h-20 w-16" }: Props) {
  if (locked) {
    return (
      <svg viewBox="0 0 64 80" className={className} aria-hidden="true">
        <path d="M18 0 L32 28 L46 0 Z" fill="#d8d2c4" />
        <circle cx="32" cy="50" r="24" fill="#e8e1d2" stroke="#d0c7b4" strokeWidth="4" />
        <text x="32" y="60" textAnchor="middle" fontSize="28" fontWeight="900" fill="#b9ae97">?</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 80" className={className} aria-hidden="true">
      <path d="M18 0 L32 28 L46 0 Z" fill={color} />
      <path d="M24 0 L32 18 L40 0 Z" fill="#1e63b0" />
      <circle cx="32" cy="50" r="24" fill="#eaa030" stroke="#c9851f" strokeWidth="4" />
      {[0, 45, 90, 135].map((d) => (
        <ellipse key={d} cx="32" cy="50" rx="4" ry="14" fill="#fff6d8" opacity="0.7" transform={`rotate(${d} 32 50)`} />
      ))}
      <circle cx="32" cy="50" r="6" fill={color} />
    </svg>
  );
}
