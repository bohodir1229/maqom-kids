"use server";

import { and, count, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { children, playDays } from "@/lib/db/schema";
import { isAvatar, LIMIT_OPTIONS, MAX_CHILDREN, NICK_MAX, todayTashkent } from "@/lib/children";
import { isCard, isKey, isMedal } from "@/lib/rewards";

async function parentId(): Promise<string | null> {
  const session = await auth();
  return session?.user?.id ?? null;
}

export type FormState = { error?: string; ok?: boolean };

export async function addChild(_prev: FormState, form: FormData): Promise<FormState> {
  const pid = await parentId();
  if (!pid) return { error: "Avval tizimga kiring." };
  const nickname = String(form.get("nickname") ?? "").trim().slice(0, NICK_MAX);
  const avatar = form.get("avatar");
  if (!nickname) return { error: "Taxallus yozing (masalan: Quyoshcha)." };
  if (!isAvatar(avatar)) return { error: "Rasm tanlang." };
  const [{ n }] = await db.select({ n: count() }).from(children).where(eq(children.parentId, pid));
  if (n >= MAX_CHILDREN) return { error: `Eng ko‘pi bilan ${MAX_CHILDREN} ta bola qo‘shish mumkin.` };
  await db.insert(children).values({ parentId: pid, nickname, avatar });
  revalidatePath("/kabinet");
  return { ok: true };
}

export async function setLimit(childId: string, minutes: number) {
  const pid = await parentId();
  if (!pid || !LIMIT_OPTIONS.some((m) => m === minutes)) return;
  await db
    .update(children)
    .set({ dailyLimitMin: minutes })
    .where(and(eq(children.id, childId), eq(children.parentId, pid)));
  revalidatePath("/kabinet");
}

export async function removeChild(childId: string) {
  const pid = await parentId();
  if (!pid) return;
  await db.delete(children).where(and(eq(children.id, childId), eq(children.parentId, pid)));
  revalidatePath("/kabinet");
}

export type TickResult = { minutes: number; limit: number } | null;

/**
 * Bola o'ynayotganda har daqiqada chaqiriladi: bugungi daqiqani +1 qiladi
 * va qurilmadagi yutuqlarni bolaning profiliga qo'shadi.
 */
export async function tick(
  childId: string,
  rewards: { medals: string[]; cards: string[]; keys: string[] },
  addMinute: boolean,
): Promise<TickResult> {
  const pid = await parentId();
  if (!pid) return null;
  const [child] = await db
    .select()
    .from(children)
    .where(and(eq(children.id, childId), eq(children.parentId, pid)))
    .limit(1);
  if (!child) return null;

  const merge = (a: string[], b: string[]) => Array.from(new Set([...a, ...b]));
  const medals = merge(child.medals, rewards.medals.filter(isMedal));
  const cards = merge(child.cards, rewards.cards.filter(isCard));
  const keys = merge(child.keys, rewards.keys.filter(isKey));
  if (medals.length !== child.medals.length || cards.length !== child.cards.length || keys.length !== child.keys.length) {
    await db.update(children).set({ medals, cards, keys }).where(eq(children.id, child.id));
  }

  const day = todayTashkent();
  const [row] = addMinute
    ? await db
        .insert(playDays)
        .values({ childId: child.id, day, minutes: 1 })
        .onConflictDoUpdate({ target: [playDays.childId, playDays.day], set: { minutes: sql`${playDays.minutes} + 1` } })
        .returning({ minutes: playDays.minutes })
    : await db
        .select({ minutes: playDays.minutes })
        .from(playDays)
        .where(and(eq(playDays.childId, child.id), eq(playDays.day, day)));
  return { minutes: row?.minutes ?? 0, limit: child.dailyLimitMin };
}
