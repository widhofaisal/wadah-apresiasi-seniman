import { LogOut } from "lucide-react";
import Image from "next/image";
import { logoutAction } from "@/actions/auth";
import { AdminNavLinks } from "@/components/admin/nav-links";

export function AdminSidebar({ adminName }: { adminName: string }) {
  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r bg-background md:sticky md:top-0 md:flex">
      <SidebarHeader adminName={adminName} />
      <AdminNavLinks />
      <LogoutForm />
    </aside>
  );
}

export function SidebarHeader({ adminName }: { adminName: string }) {
  return (
    <div className="flex items-center gap-2 border-b px-4 py-4">
      <Image src="/logo.webp" alt="Logo WAPRES" width={32} height={32} />
      <div>
        <p className="text-sm font-semibold leading-none">WAPRES Admin</p>
        <p className="text-xs text-muted-foreground">{adminName}</p>
      </div>
    </div>
  );
}

export function LogoutForm() {
  return (
    <form action={logoutAction} className="border-t p-2">
      <button
        type="submit"
        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <LogOut className="size-4" />
        Keluar
      </button>
    </form>
  );
}
