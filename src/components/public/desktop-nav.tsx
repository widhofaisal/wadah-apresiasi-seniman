"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PUBLIC_ABOUT_LINKS } from "@/components/public/nav-items";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const NAV_LINK_CLASS =
  "relative py-2 text-[0.8rem] font-semibold tracking-wide text-muted-foreground uppercase transition-colors hover:text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:content-[''] hover:after:scale-x-100";
const NAV_LINK_ACTIVE = "text-foreground after:scale-x-100 after:bg-primary";

export function PublicDesktopNav() {
  const pathname = usePathname();
  const isAboutActive = PUBLIC_ABOUT_LINKS.some((link) => pathname === link.href);

  return (
    <nav className="hidden items-center gap-7 md:flex">
      <Link href="/" className={cn(NAV_LINK_CLASS, pathname === "/" && NAV_LINK_ACTIVE)}>
        Beranda
      </Link>

      <DropdownMenu>
        <DropdownMenuTrigger
          className={cn(
            NAV_LINK_CLASS,
            "flex items-center gap-1 outline-none",
            isAboutActive && NAV_LINK_ACTIVE,
          )}
        >
          Tentang Kami
          <ChevronDown className="size-3.5 normal-case" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {PUBLIC_ABOUT_LINKS.map((link) => (
            <DropdownMenuItem key={link.href} render={<Link href={link.href} />}>
              {link.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Link
        href="/berita"
        className={cn(NAV_LINK_CLASS, pathname.startsWith("/berita") && NAV_LINK_ACTIVE)}
      >
        Berita
      </Link>
      <Link
        href="/agenda"
        className={cn(NAV_LINK_CLASS, pathname.startsWith("/agenda") && NAV_LINK_ACTIVE)}
      >
        Agenda
      </Link>
      <Link
        href="/galeri"
        className={cn(NAV_LINK_CLASS, pathname === "/galeri" && NAV_LINK_ACTIVE)}
      >
        Galeri
      </Link>
      <Link
        href="/kontak"
        className={cn(NAV_LINK_CLASS, pathname === "/kontak" && NAV_LINK_ACTIVE)}
      >
        Kontak
      </Link>
    </nav>
  );
}
