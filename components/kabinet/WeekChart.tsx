type Props = { days: { day: string; minutes: number }[]; limit: number };

const WEEKDAYS = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];

/** Oxirgi 7 kunlik o‘yin vaqti ustunlari. */
export default function WeekChart({ days, limit }: Props) {
  const max = Math.max(limit, ...days.map((d) => d.minutes), 1);
  return (
    <div>
      <div className="flex h-28 items-end gap-2" role="img" aria-label="Oxirgi 7 kunlik o‘yin vaqti">
        {days.map((d) => {
          const h = Math.round((d.minutes / max) * 100);
          const over = d.minutes >= limit;
          return (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-xs font-bold opacity-70">{d.minutes}</span>
              <div className="flex h-20 w-full items-end rounded-lg bg-cream-deep/60">
                <div
                  className={`w-full rounded-lg ${over ? "bg-saffron" : "bg-turquoise"}`}
                  style={{ height: `${Math.max(h, d.minutes > 0 ? 6 : 0)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-1 flex gap-2">
        {days.map((d) => (
          <span key={d.day} className="flex-1 text-center text-xs font-bold opacity-70">
            {WEEKDAYS[new Date(`${d.day}T12:00:00Z`).getUTCDay()]}
          </span>
        ))}
      </div>
    </div>
  );
}
