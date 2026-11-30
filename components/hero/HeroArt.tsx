import { SKINS, type Hero } from "@/lib/hero";

type Props = { hero: Hero; className?: string };

/** Qahramon rasmi: tana, kiyim, bosh kiyim va qo‘ldagi cholg‘u. */
export default function HeroArt({ hero, className = "h-40 w-32" }: Props) {
  const skin = SKINS[hero.skin];
  return (
    <svg viewBox="0 0 120 160" className={className} role="img" aria-label="Mening qahramonim">
      <defs>
        <pattern id="atlas" width="16" height="20" patternUnits="userSpaceOnUse">
          <rect width="16" height="20" fill="#cf3b45" />
          <path d="M0 0 L8 10 L0 20 Z" fill="#eaa030" />
          <path d="M16 0 L8 10 L16 20 Z" fill="#1f9e96" />
          <path d="M8 4 L11 10 L8 16 L5 10 Z" fill="#fff6d8" />
        </pattern>
        <pattern id="adras" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#b5408a" />
          <rect x="0" width="4" height="12" fill="#1e63b0" />
          <circle cx="8" cy="6" r="2" fill="#fff6d8" />
        </pattern>
      </defs>

      {/* oyoqlar */}
      <rect x="46" y="134" width="10" height="18" rx="4" fill={skin} />
      <rect x="64" y="134" width="10" height="18" rx="4" fill={skin} />
      <ellipse cx="51" cy="153" rx="9" ry="5" fill="#2a2350" />
      <ellipse cx="69" cy="153" rx="9" ry="5" fill="#2a2350" />

      {/* kiyim */}
      <Outfit id={hero.outfit} />

      {/* qo‘llar */}
      <rect x="22" y="86" width="11" height="34" rx="5" fill={skin} transform="rotate(12 27 86)" />
      <rect x="87" y="86" width="11" height="34" rx="5" fill={skin} transform="rotate(-12 93 86)" />

      {/* bosh */}
      {hero.kind === "qiz" && (
        <>
          <path d="M34 50 C30 80 34 98 40 104" stroke="#2a2350" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M86 50 C90 80 86 98 80 104" stroke="#2a2350" strokeWidth="7" fill="none" strokeLinecap="round" />
        </>
      )}
      <circle cx="60" cy="50" r="27" fill={skin} />
      <path d="M34 46 C38 28 82 28 86 46 C78 38 42 38 34 46Z" fill="#2a2350" />
      <circle cx="50" cy="52" r="3.5" fill="#2a2350" />
      <circle cx="70" cy="52" r="3.5" fill="#2a2350" />
      <circle cx="44" cy="61" r="4" fill="#f29b9b" opacity="0.6" />
      <circle cx="76" cy="61" r="4" fill="#f29b9b" opacity="0.6" />
      <path d="M52 64 Q60 72 68 64" stroke="#2a2350" strokeWidth="3" fill="none" strokeLinecap="round" />

      <Hat id={hero.hat} />
      <Item id={hero.item} />
    </svg>
  );
}

function Outfit({ id }: { id: Hero["outfit"] }) {
  const body = "M40 78 L80 78 L92 138 L28 138 Z";
  if (id === "oq") return <path d={body} fill="#ffffff" stroke="#e7dcc6" strokeWidth="2" />;
  if (id === "atlas") return <path d={body} fill="url(#atlas)" />;
  if (id === "adras") return <path d={body} fill="url(#adras)" />;
  return (
    <g>
      <path d={body} fill="#2a2350" />
      <path d="M60 78 L60 138" stroke="#eaa030" strokeWidth="3" />
      <path d="M40 78 L28 138 M80 78 L92 138" stroke="#eaa030" strokeWidth="4" />
      <rect x="40" y="106" width="40" height="6" fill="#eaa030" />
    </g>
  );
}

function Hat({ id }: { id: Hero["hat"] }) {
  if (id === "toj") {
    return (
      <g>
        <path d="M38 34 L42 14 L52 26 L60 10 L68 26 L78 14 L82 34 Z" fill="#eaa030" stroke="#c9851f" strokeWidth="2" />
        <circle cx="60" cy="24" r="3.5" fill="#cf3b45" />
        <circle cx="47" cy="28" r="2.5" fill="#1f9e96" />
        <circle cx="73" cy="28" r="2.5" fill="#1f9e96" />
      </g>
    );
  }
  const fill = id === "doppi" ? "#2a2350" : id === "gul" ? "#1f9e96" : "#eaa030";
  const motif = id === "zar" ? "#cf3b45" : "#ffffff";
  return (
    <g>
      <path d="M36 34 Q36 14 60 14 Q84 14 84 34 Z" fill={fill} />
      {id === "gul" ? (
        [44, 60, 76].map((x) => <circle key={x} cx={x} cy="26" r="4" fill="#cf3b45" stroke="#fff" strokeWidth="1.5" />)
      ) : (
        [46, 60, 74].map((x) => <path key={x} d={`M${x} 20 q5 6 0 12 q-5 -6 0 -12z`} fill={motif} />)
      )}
    </g>
  );
}

function Item({ id }: { id: Hero["item"] }) {
  if (id === "yoq") return null;
  if (id === "doira") {
    return (
      <g>
        <circle cx="100" cy="122" r="15" fill="#f6e2b5" stroke="#b5408a" strokeWidth="5" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={(100 + 15 * Math.cos((a * Math.PI) / 180)).toFixed(2)} cy={(122 + 15 * Math.sin((a * Math.PI) / 180)).toFixed(2)} r="2.5" fill="#eaa030" />
        ))}
      </g>
    );
  }
  if (id === "nay") {
    return (
      <g transform="rotate(-35 100 118)">
        <rect x="80" y="114" width="44" height="7" rx="3" fill="#e0b070" />
        {[88, 96, 104, 112].map((x) => <circle key={x} cx={x} cy="117.5" r="1.6" fill="#6b3615" />)}
      </g>
    );
  }
  return (
    <g transform="rotate(-20 100 120)">
      <rect x="98" y="72" width="5" height="44" rx="2" fill="#8a4b22" />
      <ellipse cx="100.5" cy="124" rx="11" ry="14" fill="#c26a2e" />
      <circle cx="100.5" cy="124" r="3" fill="#6b3615" />
    </g>
  );
}
