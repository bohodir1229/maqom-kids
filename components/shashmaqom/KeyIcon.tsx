type Props = { color: string; className?: string; faded?: boolean; metal?: string };

export default function KeyIcon({ color, className = "h-8 w-8", faded = false, metal = "#eaa030" }: Props) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" opacity={faded ? 0.25 : 1}>
      <circle cx="13" cy="13" r="9" fill="none" stroke={faded ? "#9a927f" : metal} strokeWidth="5" />
      <circle cx="13" cy="13" r="3" fill={faded ? "#9a927f" : color} />
      <path d="M19 19 L35 35 M28 28 L32 24 M32 32 L36 28" stroke={faded ? "#9a927f" : metal} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
