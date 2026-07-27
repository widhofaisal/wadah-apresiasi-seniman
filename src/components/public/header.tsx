"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PublicDesktopNav } from "@/components/public/desktop-nav";
import { PublicMobileNav } from "@/components/public/mobile-nav";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header({ siteTitle }: { siteTitle: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-background/90 backdrop-blur-lg"
          : "border-b border-transparent bg-background",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-all duration-300",
          scrolled ? "h-16" : "h-16 sm:h-22",
        )}
      >
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <Image
            src="/logo.webp"
            alt={`Logo ${siteTitle}`}
            width={44}
            height={44}
            priority
            className="transition-transform duration-500 group-hover:rotate-[8deg]"
          />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
              {siteTitle}
            </span>
            <span className="mt-1 hidden text-[0.6rem] font-semibold tracking-[0.26em] text-muted-foreground uppercase sm:block">
              Wadah Apresiasi Seniman
            </span>
          </span>
        </Link>

        <PublicDesktopNav />

        <div className="flex items-center gap-2">
          <Button
            render={<Link href="/kontak" />}
            nativeButton={false}
            className="hidden rounded-none px-5 text-xs font-semibold tracking-[0.12em] uppercase md:inline-flex"
          >
            Hubungi Kami
          </Button>
          <PublicMobileNav />
        </div>
      </div>
    </header>
  );
}
