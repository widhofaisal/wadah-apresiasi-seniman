import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

/** Server-side helper for admin pages/layouts: redirects to login if no session. */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }
  return session.user;
}

/**
 * Defense-in-depth check for Server Actions (mutations). Proxy/middleware
 * protects page routes, but Next.js docs explicitly warn that a matcher
 * change can silently remove Proxy coverage for a Server Function — so every
 * mutating admin action re-checks the session itself instead of trusting
 * Proxy alone.
 */
export async function assertAdmin() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized: admin session required.");
  }
  return session.user;
}
