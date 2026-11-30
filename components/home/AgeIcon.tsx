import type { AgeGroup } from "@/lib/ageGroups";

export default function AgeIcon({ icon }: { icon: AgeGroup["icon"] }) {
  if (icon === "flower") {
    return (
      <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
        <path d="M32 34 V60" stroke="#4f9a3c" strokeWidth="5" strokeLinecap="round" />
        <path d="M32 50 Q18 44 16 34 Q28 36 32 46Z" fill="#4f9a3c" />
        {[0, 72, 144, 216, 288].map((d) => (
          <ellipse key={d} cx="32" cy="14" rx="7" ry="11" fill="#fff" transform={`rotate(${d} 32 24)`} />
        ))}
        <circle cx="32" cy="24" r="7" fill="#eaa030" />
      </svg>
    );
  }
  if (icon === "drum") {
    return (
      <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="#eaa030" />
        <circle cx="32" cy="32" r="20" fill="#fbf4e6" />
        {[0, 60, 120, 180, 240, 300].map((d) => (
          <circle key={d} cx={(32 + Math.cos((d * Math.PI) / 180) * 26).toFixed(2)} cy={(32 + Math.sin((d * Math.PI) / 180) * 26).toFixed(2)} r="4" fill="#fff" stroke="#8a5a12" strokeWidth="1.5" />
        ))}
        <circle cx="32" cy="32" r="6" fill="#cf3b45" opacity="0.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
      <path d="M8 46 L12 18 L24 32 L32 12 L40 32 L52 18 L56 46Z" fill="#eaa030" />
      <rect x="8" y="46" width="48" height="8" rx="3" fill="#fff" />
      <circle cx="32" cy="34" r="5" fill="#cf3b45" />
      <circle cx="18" cy="38" r="3.5" fill="#fff" />
      <circle cx="46" cy="38" r="3.5" fill="#fff" />
    </svg>
  );
}
