"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Doiracha from "@/components/mascots/Doiracha";
import { tick, type TickResult } from "@/app/kabinet/actions";
import { readActiveChild, serverActiveChild, subscribeActiveChild } from "@/lib/activeChild";
import { readRewards } from "@/lib/rewards";

const MINUTE = 60_000;

/**
 * Ota-ona "Shu qurilmada o‘ynasin" ni tanlagan bo‘lsa: har daqiqada vaqtni hisoblaydi,
 * yutuqlarni kabinetga yuboradi va kunlik limit tugaganda yumshoq to‘xtatadi.
 */
export default function PlayTimer() {
  const child = useSyncExternalStore(subscribeActiveChild, readActiveChild, serverActiveChild);
  const pathname = usePathname();
  const [status, setStatus] = useState<TickResult>(null);
  const childId = child?.id;
  const inKabinet = pathname.startsWith("/kabinet");

  useEffect(() => {
    if (!childId) return;
    let alive = true;
    const send = async (addMinute: boolean) => {
      try {
        const res = await tick(childId, readRewards(), addMinute);
        if (alive) setStatus(res);
      } catch {
        /* internet yo‘q bo‘lsa — o‘yin davom etadi */
      }
    };
    void send(false);
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible" && !inKabinet) void send(true);
    }, MINUTE);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [childId, inKabinet]);

  if (!child || !status || inKabinet) return null;
  const left = status.limit - status.minutes;

  if (left <= 0) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="time-up-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4"
      >
        <div className="flex max-w-sm flex-col items-center gap-3 rounded-3xl bg-cream p-6 text-center">
          <Doiracha className="h-28 w-28" />
          <h2 id="time-up-title" className="text-2xl font-black">
            Barakalla, {child.nickname}!
          </h2>
          <p className="text-lg font-bold">Bugungi o‘yin vaqti tugadi. Ko‘zlaringiz dam olsin, ertaga yana o‘ynaymiz!</p>
          <Link href="/kabinet" className="text-sm font-bold underline opacity-70">
            Ota-onalar uchun
          </Link>
        </div>
      </div>
    );
  }

  if (left <= 2) {
    return (
      <div
        role="status"
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-saffron px-5 py-2 font-black text-white shadow-lg"
      >
        Yana {left} daqiqa o‘ynash mumkin
      </div>
    );
  }
  return null;
}
