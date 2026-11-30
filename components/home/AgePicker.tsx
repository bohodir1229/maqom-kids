"use client";

import { useSyncExternalStore } from "react";
import { AGE_GROUPS, type AgeGroupId } from "@/lib/ageGroups";
import AgeIcon from "./AgeIcon";

const STORAGE_KEY = "maqom-kids-age";

function readSaved(): AgeGroupId | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return AGE_GROUPS.some((g) => g.id === v) ? (v as AgeGroupId) : null;
  } catch {
    return null;
  }
}

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export default function AgePicker() {
  const selected = useSyncExternalStore(subscribe, readSaved, () => null);

  function choose(id: AgeGroupId) {
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* saqlab bo‘lmasa ham ishlayveradi */
    }
    listeners.forEach((l) => l());
  }

  const chosen = AGE_GROUPS.find((g) => g.id === selected);

  return (
    <section aria-labelledby="age-title" className="w-full">
      <h2 id="age-title" className="mb-6 text-center text-2xl font-black sm:text-3xl">
        Yoshingizni tanlang
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {AGE_GROUPS.map((g) => {
          const active = g.id === selected;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => choose(g.id)}
              aria-pressed={active}
              style={{ backgroundColor: g.color }}
              className={`group flex min-h-44 flex-col items-center justify-center gap-2 rounded-[2rem] border-4 p-5 text-white shadow-[0_8px_0_rgba(42,35,80,0.25)] transition active:translate-y-1 active:shadow-[0_4px_0_rgba(42,35,80,0.25)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron ${
                active ? "scale-[1.03] border-saffron" : "border-white/70 hover:-translate-y-1"
              }`}
            >
              <span className="transition group-hover:scale-110">
                <AgeIcon icon={g.icon} />
              </span>
              <span className="text-3xl font-black">{g.range}</span>
              <span className="text-lg font-extrabold">{g.title}</span>
              <span className="text-sm font-semibold opacity-90">{g.hint}</span>
              {active && (
                <span className="mt-1 rounded-full bg-white px-3 py-1 text-sm font-black text-ink">
                  ✓ Tanlandi
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mx-auto mt-6 min-h-14 max-w-xl rounded-3xl bg-white/80 px-5 py-4 text-center text-lg font-bold"
      >
        {chosen
          ? `Ajoyib! ${chosen.range} uchun o‘yinlar tanlandi. Pastdagi o‘yinni boshlang!`
          : "Qaysi guruhdasiz? Katta tugmani bosing!"}
      </p>
    </section>
  );
}
