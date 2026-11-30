import { MAX_STARS } from "@/lib/rewards";

type Props = { count: number; className?: string; label?: boolean };

/** ★★☆ — o‘yindagi yulduzlar */
export default function StarRow({ count, className = "h-5 w-5", label = true }: Props) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={label ? `${count} ta yulduz, ${MAX_STARS} tadan` : undefined}>
      {Array.from({ length: MAX_STARS }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"
            fill={i < count ? "#eaa030" : "rgba(255,255,255,0.35)"}
            stroke={i < count ? "#c9851f" : "rgba(42,35,80,0.25)"}
            strokeWidth="1.2"
          />
        </svg>
      ))}
    </span>
  );
}
