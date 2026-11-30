import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { eq } from "drizzle-orm";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/lib/db";
import { accounts, sessions, users, verificationTokens } from "@/lib/db/schema";

/**
 * Ota-ona Google orqali kiradi.
 * Kerakli kalitlar (.env yoki Vercel'da): AUTH_SECRET, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET.
 */
/** Faqat kompyuterda sinash uchun (AUTH_DEV_LOGIN=1). Vercel'da hech qachon yoqilmaydi. */
export const devLoginEnabled = process.env.NODE_ENV !== "production" && process.env.AUTH_DEV_LOGIN === "1";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db, {
    usersTable: users,
    accountsTable: accounts,
    sessionsTable: sessions,
    verificationTokensTable: verificationTokens,
  }),
  providers: [Google, ...devProviders()],
  session: { strategy: "jwt" },
  pages: { signIn: "/kabinet" },
  callbacks: {
    jwt({ token, user }) {
      if (user?.id) token.uid = user.id;
      return token;
    },
    session({ session, token }) {
      if (typeof token.uid === "string") session.user.id = token.uid;
      return session;
    },
  },
});

export const googleReady = Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);


function devProviders() {
  if (!devLoginEnabled) return [];
  return [
    Credentials({
      id: "dev",
      name: "Sinov",
      credentials: {},
      async authorize() {
        const email = "sinov@maqom-kids.local";
        const found = await db.select().from(users).where(eq(users.email, email)).limit(1);
        const user = found[0] ?? (await db.insert(users).values({ email, name: "Sinov ota-ona" }).returning())[0];
        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ];
}
