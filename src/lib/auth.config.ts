import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe NextAuth config (used by middleware). Must not import Prisma or
 * bcryptjs here — those need the Node.js runtime and would break the Edge
 * middleware bundle. The Credentials provider itself lives in auth.ts.
 */
export const authConfig = {
  // Required for self-hosted deployments (not on Vercel) — Auth.js rejects
  // requests with an unrecognized Host header in production otherwise.
  trustHost: true,
  pages: {
    signIn: "/admin/login",
  },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isLoginPage = nextUrl.pathname === "/admin/login";
      const isOnAdmin = nextUrl.pathname.startsWith("/admin");

      if (!isOnAdmin) return true;
      if (isLoginPage) {
        if (isLoggedIn) {
          return Response.redirect(new URL("/admin", nextUrl));
        }
        return true;
      }
      return isLoggedIn;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
