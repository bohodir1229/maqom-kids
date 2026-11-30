"use client";

import { useSyncExternalStore } from "react";
import HeroArt from "./HeroArt";
import {
  HATS,
  ITEMS,
  OUTFITS,
  SKINS,
  readHero,
  saveHero,
  serverHero,
  subscribeHero,
  type Choice,
  type Hero,
  type Skin,
} from "@/lib/hero";
import { readRewards, serverRewards, subscribeRewards, totalStars } from "@/lib/rewards";

/** Qahramonni bezash: yulduz yetganda buyum ochiladi. */
export default function HeroStudio() {
  const hero = useSyncExternalStore(subscribeHero, readHero, serverHero);
  const rewards = useSyncExternalStore(subscribeRewards, readRewards, serverRewards);
  const stars = totalStars(rewards);
  const set = (patch: Partial<Hero>) => saveHero({ ...hero, ...patch });

  return (
    <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-start">
      <div className="flex flex-col items-center gap-3 rounded-[2rem] bg-white p-6 shadow-sm lg:sticky lg:top-4 lg:w-80">
        <HeroArt hero={hero} className="h-56 w-44" />
        <p className="text-2xl font-black">
          <span className="text-saffron">★</span> {stars} yulduz
        </p>
        <p className="text-center text-sm font-semibold opacity-70">
          O‘yinlarni tugatib yulduz yig‘ing. Har bir o‘yinda 3 tagacha yulduz bor.
        </p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <Group title="Qahramon">
          {(["qiz", "bola"] as const).map((k) => (
            <Option key={k} active={hero.kind === k} onClick={() => set({ kind: k })} label={k === "qiz" ? "Qiz" : "Bola"}>
              <HeroArt hero={{ ...hero, kind: k }} className="h-20 w-16" />
            </Option>
          ))}
          {(Object.keys(SKINS) as Skin[]).map((s, i) => (
            <Option key={s} active={hero.skin === s} onClick={() => set({ skin: s })} label={`Rang ${i + 1}`}>
              <span className="block h-12 w-12 rounded-full border-4 border-white shadow" style={{ backgroundColor: SKINS[s] }} />
            </Option>
          ))}
        </Group>
        <ItemGroup title="Bosh kiyim" list={HATS} stars={stars} value={hero.hat} onPick={(id) => set({ hat: id })} hero={hero} field="hat" />
        <ItemGroup title="Kiyim" list={OUTFITS} stars={stars} value={hero.outfit} onPick={(id) => set({ outfit: id })} hero={hero} field="outfit" />
        <ItemGroup title="Cholg‘u" list={ITEMS} stars={stars} value={hero.item} onPick={(id) => set({ item: id })} hero={hero} field="item" />
      </div>
    </div>
  );
}

function ItemGroup<T extends string>({
  title,
  list,
  stars,
  value,
  onPick,
  hero,
  field,
}: {
  title: string;
  list: Choice<T>[];
  stars: number;
  value: T;
  onPick: (id: T) => void;
  hero: Hero;
  field: "hat" | "outfit" | "item";
}) {
  return (
    <Group title={title}>
      {list.map((c) => {
        const locked = c.need > stars;
        return (
          <Option
            key={c.id}
            active={value === c.id}
            disabled={locked}
            onClick={() => onPick(c.id)}
            label={c.name}
            note={locked ? `★ ${c.need} kerak` : undefined}
          >
            <span className={locked ? "opacity-30 grayscale" : ""}>
              <HeroArt hero={{ ...hero, [field]: c.id }} className="h-20 w-16" />
            </span>
          </Option>
        );
      })}
    </Group>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-xl font-black">{title}</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">{children}</div>
    </section>
  );
}

function Option({
  active,
  disabled = false,
  onClick,
  label,
  note,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`flex flex-col items-center gap-1 rounded-2xl border-4 bg-white p-2 text-sm font-black transition ${
        active ? "border-saffron" : "border-white hover:-translate-y-0.5"
      } disabled:cursor-not-allowed`}
    >
      {children}
      <span className="leading-tight">{label}</span>
      {note && <span className="text-xs font-bold text-pomegranate">{note}</span>}
    </button>
  );
}
