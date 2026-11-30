type Props = { open: boolean; color: string; className?: string };

/** Boychechak guli: yopiq g‘uncha yoki ochilgan gul */
export default function Flower({ open, color, className = "h-16 w-12" }: Props) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden="true">
      <path d="M24 30 V62" stroke="#4f9a3c" strokeWidth="4" strokeLinecap="round" />
      <path d="M24 50 Q12 46 10 36 Q20 38 24 46Z" fill="#4f9a3c" />
      {open ? (
        <g>
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <ellipse key={d} cx="24" cy="12" rx="6" ry="10" fill={color} transform={`rotate(${d} 24 22)`} />
          ))}
          <circle cx="24" cy="22" r="6" fill="#eaa030" />
        </g>
      ) : (
        <path d="M24 12 C32 16 32 28 24 32 C16 28 16 16 24 12Z" fill="#9cc98a" stroke="#4f9a3c" strokeWidth="2" />
      )}
    </svg>
  );
}
