import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { and, eq, gte, inArray } from "drizzle-orm";
import IkatBand from "@/components/home/IkatBand";
import AddChildForm from "@/components/kabinet/AddChildForm";
import ChildAvatar from "@/components/kabinet/ChildAvatar";
import ChildControls from "@/components/kabinet/ChildControls";
import WeekChart from "@/components/kabinet/WeekChart";
import { auth, devLoginEnabled, googleReady, signIn, signOut } from "@/auth";
import { db } from "@/lib/db";
import { children, playDays } from "@/lib/db/schema";
import { lastDays, MAX_CHILDREN } from "@/lib/children";
import { MEDALS } from "@/lib/rewards";
import { INSTRUMENTS } from "@/lib/instruments";
import { MAQOMS } from "@/lib/maqoms";

export const metadata: Metadata = {
  title: "Ota-onalar kabineti — Maqom Kids",
  description: "Bolalar profillari, kunlik o‘yin vaqti va yutuqlar",
};

export default function KabinetPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <IkatBand />
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 pt-4">
        <Link
          href="/"
          aria-label="Orqaga"
          className="whitespace-nowrap rounded-full bg-white px-4 py-2 text-lg font-black shadow-sm"
        >
          ← <span className="hidden sm:inline">Orqaga</span>
        </Link>
        <h1 className="text-center text-2xl font-black sm:text-3xl">Ota-onalar kabineti</h1>
        <span className="w-12 sm:w-28" aria-hidden="true" />
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-6">
        <Suspense fallback={<p className="text-center font-bold opacity-70">Yuklanmoqda…</p>}>
          <KabinetContent />
        </Suspense>
      </main>
      <IkatBand flip />
    </div>
  );
}

async function KabinetContent() {
  await connection(); // shaxsiy sahifa: har safar so'rov paytida chiziladi
  const session = await auth();
  const parentId = session?.user?.id;
  return parentId ? <Dashboard parentId={parentId} name={session.user?.name ?? ""} /> : <SignInPanel />;
}

function SignInPanel() {
  return (
    <section className="flex flex-col items-center gap-4 rounded-3xl bg-white p-6 text-center shadow-sm">
      <p className="text-lg font-bold">
        Kabinetga faqat ota-ona kiradi. Bu yerda bolangiz uchun kunlik o‘yin vaqtini belgilaysiz va yutuqlarini
        ko‘rasiz.
      </p>
      <p className="text-sm font-semibold opacity-70">
        Boladan hech qanday shaxsiy ma‘lumot so‘ralmaydi: faqat taxallus va multfilm rasm.
      </p>
      {googleReady ? (
        <form
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/kabinet" });
          }}
        >
          <button
            type="submit"
            className="flex items-center gap-3 rounded-full border-4 border-cream-deep bg-white px-6 py-3 text-lg font-black shadow-[0_5px_0_rgba(42,35,80,0.15)]"
          >
            <GoogleIcon /> Google orqali kirish
          </button>
        </form>
      ) : (
        <p className="rounded-2xl bg-cream px-4 py-3 font-bold">Google orqali kirish tez orada yoqiladi.</p>
      )}
      {devLoginEnabled && (
        <form
          action={async () => {
            "use server";
            await signIn("dev", { redirectTo: "/kabinet" });
          }}
        >
          <button type="submit" className="rounded-full bg-ink px-5 py-2 font-black text-white">
            Sinov kirish (faqat kompyuterda)
          </button>
        </form>
      )}
    </section>
  );
}

async function Dashboard({ parentId, name }: { parentId: string; name: string }) {
  const kids = await db.select().from(children).where(eq(children.parentId, parentId)).orderBy(children.createdAt);
  const days = lastDays(7);
  const rows = kids.length
    ? await db
        .select()
        .from(playDays)
        .where(and(inArray(playDays.childId, kids.map((k) => k.id)), gte(playDays.day, days[0])))
    : [];
  const today = days[days.length - 1];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg font-bold">Assalomu alaykum{name ? `, ${name}` : ""}!</p>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/kabinet" });
          }}
        >
          <button type="submit" className="rounded-full bg-white px-4 py-2 font-black shadow-sm">
            Chiqish
          </button>
        </form>
      </div>

      {kids.length === 0 && (
        <p className="rounded-3xl bg-white/70 p-5 text-center font-bold">
          Hali bola qo‘shilmagan. Pastdagi formadan birinchisini qo‘shing.
        </p>
      )}

      {kids.map((k) => {
        const week = days.map((d) => ({
          day: d,
          minutes: rows.find((r) => r.childId === k.id && r.day === d)?.minutes ?? 0,
        }));
        const todayMin = week.find((w) => w.day === today)?.minutes ?? 0;
        return (
          <section key={k.id} className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <ChildAvatar avatar={k.avatar} className="h-20 w-20" />
              <div className="flex-1">
                <h2 className="text-2xl font-black">{k.nickname}</h2>
                <p className="font-bold">
                  Bugun: <span className={todayMin >= k.dailyLimitMin ? "text-saffron" : "text-turquoise"}>{todayMin}</span>{" "}
                  / {k.dailyLimitMin} daqiqa
                </p>
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-2 text-center">
              <Stat label="Medallar" value={`${k.medals.length}/${MEDALS.length}`} />
              <Stat label="Kartochkalar" value={`${k.cards.length}/${INSTRUMENTS.length}`} />
              <Stat label="Maqom kalitlari" value={`${k.keys.length}/${MAQOMS.length}`} />
            </dl>
            <WeekChart days={week} limit={k.dailyLimitMin} />
            <ChildControls id={k.id} nickname={k.nickname} avatar={k.avatar} limit={k.dailyLimitMin} />
          </section>
        );
      })}

      {kids.length < MAX_CHILDREN && <AddChildForm />}

      <p className="text-center text-sm font-semibold opacity-70">
        Maslahat: bola o‘ynaydigan telefon yoki planshetda shu kabinetga bir marta kirib, “Shu qurilmada
        o‘ynasin” tugmasini bosing. Shunda vaqt hisoblanadi va yutuqlar shu yerda ko‘rinadi.
      </p>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-cream p-2">
      <dt className="text-xs font-bold opacity-70">{label}</dt>
      <dd className="text-xl font-black">{value}</dd>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
