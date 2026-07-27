"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { AdminNavLinks } from "@/components/admin/nav-links";
import { LogoutForm, SidebarHeader } from "@/components/admin/sidebar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function AdminMobileNav({ adminName }: { adminName: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Buka menu" />}
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="flex w-64 flex-col p-0">
        <SheetTitle className="sr-only">Menu Admin</SheetTitle>
        <SidebarHeader adminName={adminName} />
        <AdminNavLinks onNavigate={() => setOpen(false)} />
        <LogoutForm />
      </SheetContent>
    </Sheet>
  );
}
