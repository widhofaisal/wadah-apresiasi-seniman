import type { Metadata } from "next";
import Image from "next/image";
import { AdminMobileNav } from "@/components/admin/mobile-nav";
import { AdminSidebar } from "@/components/admin/sidebar";
import { requireAdmin } from "@/lib/session";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: {
    default: "Dashboard Admin — WAPRES",
    template: "%s — Admin WAPRES",
  },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();
  const adminName = admin.name ?? admin.email ?? "Admin";

  return (
    <div className="flex min-h-screen bg-muted/20">
      <AdminSidebar adminName={adminName} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center gap-3 border-b bg-background px-4 py-3 md:hidden">
          <AdminMobileNav adminName={adminName} />
          <Image src="/logo.webp" alt="Logo WAPRES" width={28} height={28} />
          <span className="text-sm font-semibold">WAPRES Admin</span>
        </header>
        <main className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
      </div>
      <Toaster />
    </div>
  );
}
