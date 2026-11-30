import type { InstrumentId } from "@/lib/instruments";

type Props = { id: InstrumentId; className?: string };

/** Cholg'ularning soddalashtirilgan multfilm rasmlari */
export default function InstrumentIcon({ id, className = "h-28 w-28" }: Props) {
  const common = { viewBox: "0 0 120 120", className, "aria-hidden": true as const };
  switch (id) {
    case "dutor":
      return (
        <svg {...common}>
          <rect x="56" y="6" width="8" height="66" rx="4" fill="#8a4b22" />
          <rect x="52" y="4" width="16" height="10" rx="4" fill="#6b3615" />
          <path d="M60 60 C88 60 96 88 90 102 C84 116 36 116 30 102 C24 88 32 60 60 60Z" fill="#c26a2e" />
          <circle cx="60" cy="92" r="6" fill="#6b3615" />
          <line x1="58" y1="10" x2="58" y2="108" stroke="#fbf4e6" strokeWidth="1.5" />
          <line x1="62" y1="10" x2="62" y2="108" stroke="#fbf4e6" strokeWidth="1.5" />
        </svg>
      );
    case "tanbur":
      return (
        <svg {...common}>
          <rect x="56" y="2" width="8" height="82" rx="4" fill="#7a3d18" />
          {[12, 22, 32, 42, 52, 62, 72].map((y) => (
            <rect key={y} x="54" y={y} width="12" height="2" fill="#eaa030" />
          ))}
          <path d="M60 78 C80 78 86 96 82 106 C78 116 42 116 38 106 C34 96 40 78 60 78Z" fill="#a8471f" />
          <path d="M48 96 l12 -8 l12 8 l-12 8Z" fill="#eaa030" />
          <line x1="58" y1="4" x2="58" y2="110" stroke="#fbf4e6" strokeWidth="1" />
          <line x1="61" y1="4" x2="61" y2="110" stroke="#fbf4e6" strokeWidth="1" />
        </svg>
      );
    case "gijjak":
      return (
        <svg {...common}>
          <rect x="56" y="6" width="8" height="54" rx="4" fill="#8a4b22" />
          <circle cx="60" cy="74" r="24" fill="#b5408a" />
          <circle cx="60" cy="74" r="16" fill="#f6dfb2" />
          <rect x="58" y="96" width="4" height="18" fill="#6b3615" />
          <line x1="58" y1="10" x2="58" y2="96" stroke="#2a2350" strokeWidth="1" />
          <line x1="62" y1="10" x2="62" y2="96" stroke="#2a2350" strokeWidth="1" />
          {/* kamon */}
          <path d="M14 104 Q60 52 108 32" fill="none" stroke="#6b3615" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 108 L110 38" stroke="#fbf4e6" strokeWidth="1.5" />
        </svg>
      );
    case "chang":
      return (
        <svg {...common}>
          <path d="M12 44 L108 30 L108 94 L12 84Z" fill="#1f9e96" />
          <path d="M20 50 L100 39 L100 86 L20 78Z" fill="#c9e9e4" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={i} x1="20" y1={54 + i * 4} x2="100" y2={44 + i * 6} stroke="#2a2350" strokeWidth="1" />
          ))}
          <circle cx="46" cy="64" r="5" fill="#cf3b45" />
          {/* cho'plar */}
          <path d="M30 20 L54 58" stroke="#8a4b22" strokeWidth="4" strokeLinecap="round" />
          <path d="M84 12 L74 56" stroke="#8a4b22" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "nay":
      return (
        <svg {...common}>
          <rect x="8" y="50" width="104" height="20" rx="10" fill="#d9a86a" />
          <rect x="8" y="52" width="104" height="6" rx="3" fill="#ecc790" />
          <rect x="22" y="50" width="5" height="20" fill="#1e63b0" />
          <rect x="94" y="50" width="5" height="20" fill="#1e63b0" />
          {[40, 52, 64, 76].map((x) => (
            <circle key={x} cx={x} cy="60" r="3.5" fill="#6b3615" />
          ))}
          <path d="M16 36 q6-8 12 0 q6 8 12 0" fill="none" stroke="#4f9a3c" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "karnay":
      return (
        <svg {...common}>
          <rect x="6" y="56" width="84" height="8" rx="4" fill="#eaa030" />
          <path d="M84 60 L114 36 L114 84Z" fill="#eaa030" />
          <ellipse cx="114" cy="60" rx="4" ry="24" fill="#c9851f" />
          <rect x="30" y="54" width="6" height="12" rx="2" fill="#cf3b45" />
          <rect x="56" y="54" width="6" height="12" rx="2" fill="#cf3b45" />
          <circle cx="6" cy="60" r="6" fill="#c9851f" />
        </svg>
      );
  }
}
