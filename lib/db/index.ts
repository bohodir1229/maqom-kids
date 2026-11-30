import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/** DATABASE_URL faqat .env (kompyuterda) yoki Vercel Environment Variables'da turadi. */
// Ulanish birinchi so'rovda ochiladi, shuning uchun kalit yo'q bo'lsa ham build to'xtamaydi.
const url = process.env.DATABASE_URL ?? "postgres://kalit-yoq@localhost:1/none";

const globalForDb = globalThis as unknown as { pgClient?: ReturnType<typeof postgres> };
const client = globalForDb.pgClient ?? postgres(url, { prepare: false, max: 5 });
if (process.env.NODE_ENV !== "production") globalForDb.pgClient = client;

export const db = drizzle(client, { schema });
