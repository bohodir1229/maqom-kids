import { MAQOMS, type MaqomId } from "@/lib/maqoms";
import KeyIcon from "./KeyIcon";

type Props = { keys: MaqomId[]; onOpen: (id: MaqomId) => void };

// Xaritadagi orollar joylashuvi (foizda)
const SPOTS = [
  { x: 15, y: 26 },
  { x: 47, y: 20 },
  { x: 80, y: 30 },
  { x: 74, y: 66 },
  { x: 42, y: 80 },
  { x: 14, y: 64 },
];

export default function MaqomMap({ keys, onOpen }: Props) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border-4 border-white bg-[#cfe6f2] shadow-[0_8px_0_rgba(42,35,80,0.15)]">
      <svg viewBox="0 0 100 75" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          d={SPOTS.map((s, i) => `${i ? "L" : "M"}${s.x} ${s.y * 0.75}`).join(" ")}
          fill="none"
          stroke="#fbf4e6"
          strokeWidth="1.6"
          strokeDasharray="2.5 2"
        />
      </svg>
      {MAQOMS.map((m, i) => {
        const done = keys.includes(m.id);
        const open = i === 0 || keys.includes(MAQOMS[i - 1].id);
        return (
          <button
            key={m.id}
            type="button"
            disabled={!open}
            onClick={() => onOpen(m.id)}
            aria-label={open ? `${m.name} olamiga kirish` : `${m.name} — hali yopiq`}
            className="absolute flex w-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 transition hover:scale-105 disabled:cursor-not-allowed disabled:hover:scale-100"
            style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }}
          >
            <span
              className={`flex aspect-square w-14 items-center justify-center rounded-full border-4 shadow-md sm:w-20 ${
                done ? "border-saffron" : "border-white"
              } ${open && !done ? "animate-pulse" : ""}`}
              style={{ backgroundColor: open ? m.color : "#b9b4a6" }}
            >
              {done ? (
                <KeyIcon color="#fff" metal="#fff" className="h-8 w-8 sm:h-10 sm:w-10" />
              ) : (
                open ? (
                <span className="text-xl font-black text-white sm:text-2xl">{i + 1}</span>
              ) : (
                <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="10" rx="2" fill="#fff" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#fff" strokeWidth="2.5" />
                </svg>
              )
              )}
            </span>
            <span className="rounded-full bg-white/90 px-2 text-xs font-black sm:text-base">{m.name}</span>
          </button>
        );
      })}
    </div>
  );
}
