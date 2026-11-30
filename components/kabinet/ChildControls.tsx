"use client";

import { useSyncExternalStore, useTransition } from "react";
import { removeChild, setLimit } from "@/app/kabinet/actions";
import { readActiveChild, serverActiveChild, setActiveChild, subscribeActiveChild } from "@/lib/activeChild";
import { LIMIT_OPTIONS } from "@/lib/children";

type Props = { id: string; nickname: string; avatar: string; limit: number };

/** Kunlik limit, "shu qurilmada o‘ynaydi" va o‘chirish tugmalari. */
export default function ChildControls({ id, nickname, avatar, limit }: Props) {
  const active = useSyncExternalStore(subscribeActiveChild, readActiveChild, serverActiveChild);
  const [pending, start] = useTransition();
  const isHere = active?.id === id;

  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="mb-1 font-bold">Kunlik o‘yin vaqti</p>
        <div className="flex flex-wrap gap-2">
          {LIMIT_OPTIONS.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={m === limit}
              disabled={pending}
              onClick={() => start(() => setLimit(id, m))}
              className={`rounded-full border-4 px-3 py-1 font-black ${
                m === limit ? "border-saffron bg-ink text-white" : "border-white bg-cream"
              }`}
            >
              {m} daq
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveChild(isHere ? null : { id, nickname, avatar })}
          className={`rounded-full px-4 py-2 font-black ${isHere ? "bg-leaf text-white" : "bg-turquoise text-white"}`}
        >
          {isHere ? "✓ Shu qurilmada o‘ynaydi" : "Shu qurilmada o‘ynasin"}
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            if (!window.confirm(`${nickname} profili o‘chirilsinmi?`)) return;
            if (isHere) setActiveChild(null);
            start(() => removeChild(id));
          }}
          className="rounded-full bg-cream px-4 py-2 font-black text-pomegranate"
        >
          O‘chirish
        </button>
      </div>
    </div>
  );
}
