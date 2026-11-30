import { noteHeight } from "@/lib/tanovar";

/** Kuy bo‘lagining "rasmi": notalar balandligiga qarab nuqtalar */
export default function PieceArt({ notes, className = "h-12 w-24" }: { notes: string[]; className?: string }) {
  const w = 100;
  const step = w / (notes.length + 1);
  const pts = notes.map((n, i) => ({ x: step * (i + 1), y: 44 - noteHeight(n) * 36 }));
  return (
    <svg viewBox="0 0 100 50" className={className} aria-hidden="true">
      <polyline points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#fff" strokeWidth="2" opacity="0.6" />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="6" fill="#fff" />
      ))}
    </svg>
  );
}
