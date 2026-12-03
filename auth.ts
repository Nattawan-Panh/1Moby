import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { ALLOWED_DOMAIN } from "@/lib/constants";
import { logActivity } from "@/lib/services/log";
import { trackMission } from "@/lib/services/gamification";

class DomainError extends CredentialsSignin { code = "domain"; }
class NotFoundError extends CredentialsSignin { code = "not_registered"; }

const demoMode = process.env.DEMO_MODE === "true";
const providers = [];

if (process.env.AUTH_MICROSOFT_ENTRA_ID_ID) {
  providers.push(MicrosoftEntraID({
    clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_ID,
    clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET,
    issuer: process.env.AUTH_MICROSOFT_ENTRA_ID_ISSUER,
    authorization: { params: { scope: "openid profile email", prompt: "select_account" } },
    // Some Entra accounts have no `email` claim; fall back to the sign-in name (UPN), which is the company e-mail.
    profile: (p) => ({ id: p.sub, name: p.name, email: (p.email ?? p.preferred_username ?? "").toLowerCase(), image: null }),
  }));
}
if (process.env.AUTH_GOOGLE_ID) {
  providers.push(Google({ authorization: { params: { hd: ALLOWED_DOMAIN, prompt: "select_account" } } }));
}
providers.push(
  Credentials({
    id: "credentials",
    credentials: { email: {}, password: {}, demo: {} },
    async authorize(raw) {
      const email = String(raw?.email ?? "").trim().toLowerCase();
      if (!email.endsWith(`@${ALLOWED_DOMAIN}`)) throw new DomainError();
      const user = await db.query.users.findFirst({ where: eq(schema.users.email, email) });
      if (!user || !user.active) throw new NotFoundError();
      const isDemo = demoMode && raw?.demo === "1";
      if (!isDemo) {
        if (!user.passwordHash) return null;
        const ok = await bcrypt.compare(String(raw?.password ?? ""), user.passwordHash);
        if (!ok) return null;
      }
      return { id: user.id, email: user.email, name: `${user.firstName} ${user.lastName}` };
    },
  }),
);

export const providerIds = {
  microsoft: Boolean(process.env.AUTH_MICROSOFT_ENTRA_ID_ID),
  google: Boolean(process.env.AUTH_GOOGLE_ID),
  demo: demoMode,
};

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,
  session: { strategy: "jwt", maxAge: 60 * 60 * Number(process.env.SESSION_HOURS || 10) },
  pages: { signIn: "/login", error: "/login" },
  trustHost: true,
  callbacks: {
    async signIn({ user, account }) {
      const email = (user.email ?? "").toLowerCase();
      // SSO is restricted to company e-mail and to employees that exist in the system (imported by Admin).
      if (!email.endsWith(`@${ALLOWED_DOMAIN}`)) return "/login?error=domain";
      const dbUser = await db.query.users.findFirst({ where: eq(schema.users.email, email) });
      if (!dbUser || !dbUser.active) return "/login?error=not_registered";
      const firstToday = !dbUser.lastLoginAt || dbUser.lastLoginAt.toDateString() !== new Date().toDateString();
      await db.update(schema.users).set({ lastLoginAt: new Date() }).where(eq(schema.users.id, dbUser.id));
      await logActivity(dbUser.id, "AUTH", "LOGIN", account?.provider);
      if (firstToday) await trackMission(dbUser.id, "LOGIN").catch(() => {});
      return true;
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await db.query.users.findFirst({ where: eq(schema.users.email, user.email.toLowerCase()) });
        if (dbUser) token.uid = dbUser.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.uid) (session as unknown as { uid: string }).uid = token.uid as string;
      return session;
    },
  },
});
