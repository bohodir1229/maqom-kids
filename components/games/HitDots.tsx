import type { DoiraHit } from "@/lib/audio/sounds";

type Props = { chain: DoiraHit[]; filled: number; current: number | null };

/** Zanjirni ko‘rsatadi: katta to‘q doiracha — bum, kichik oltin — bak */
export default function HitDots({ chain, filled, current }: Props) {
  return (
    <ol className="flex min-h-14 flex-wrap items-center justify-center gap-3" aria-label="Ritm zanjiri">
      {chain.map((hit, i) => {
        const done = i < filled;
        const now = i === current;
        const size = hit === "bum" ? "h-12 w-12" : "h-8 w-8";
        const color = hit === "bum" ? "bg-ink" : "bg-saffron";
        return (
          <li
            key={i}
            aria-label={hit}
            className={`${size} rounded-full border-4 transition ${
              done || now ? `${color} border-white` : "border-ink/25 bg-transparent"
            } ${now ? "scale-125" : ""}`}
          />
        );
      })}
    </ol>
  );
}
