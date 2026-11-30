/**
 * Ma'lumotlar bazasi jadvallari.
 * Faqat ota-ona hisobi saqlanadi. Bola uchun — faqat taxallus va rasm (shaxsiy ma'lumot yo'q).
 */
import { date, integer, pgTable, primaryKey, text, timestamp, uuid } from "drizzle-orm/pg-core";

// --- Auth.js uchun standart jadvallar (ota-ona hisobi) ---
export const users = pgTable("user", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
});

export const accounts = pgTable(
  "account",
  {
    userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (t) => [primaryKey({ columns: [t.provider, t.providerAccountId] })],
);

export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").primaryKey(),
  userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.identifier, t.token] })],
);

// --- Maqom Kids jadvallari ---
export const children = pgTable("child", {
  id: uuid("id").primaryKey().defaultRandom(),
  parentId: text("parentId").notNull().references(() => users.id, { onDelete: "cascade" }),
  nickname: text("nickname").notNull(),
  avatar: text("avatar").notNull(),
  dailyLimitMin: integer("dailyLimitMin").notNull().default(30),
  medals: text("medals").array().notNull().default([]),
  keys: text("keys").array().notNull().default([]),
  cards: text("cards").array().notNull().default([]),
  createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
});

/** Har kuni necha daqiqa o'ynalgani (kunlik limit va statistika uchun). */
export const playDays = pgTable(
  "play_day",
  {
    childId: uuid("childId").notNull().references(() => children.id, { onDelete: "cascade" }),
    day: date("day", { mode: "string" }).notNull(),
    minutes: integer("minutes").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.childId, t.day] })],
);

export type Child = typeof children.$inferSelect;
