// Build paytida bazadagi jadvallarni yangilaydi. Kalit bo'lmasa — jim o'tkazib yuboradi.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.log("DATABASE_URL yo'q — migratsiya o'tkazib yuborildi.");
  process.exit(0);
}
const client = postgres(url, { max: 1 });
await migrate(drizzle(client), { migrationsFolder: "./drizzle" });
await client.end();
console.log("Baza jadvallari tayyor.");
