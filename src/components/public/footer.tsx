import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PUBLIC_NAV_LINKS } from "@/components/public/nav-items";
import { SocialLinks } from "@/components/public/social-links";
import type { getSiteSettings } from "@/lib/settings";

type SiteSettings = Awaited<ReturnType<typeof getSiteSettings>>;

const LABEL = "mb-5 text-[0.68rem] font-semibold tracking-[0.28em] text-gold uppercase";

export function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="stage-glow grain relative overflow-hidden bg-ink text-primary-foreground">
      <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-10 sm:pt-20">
        {/* Big brand statement */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.webp"
              alt={`Logo ${settings.siteTitle}`}
              width={56}
              height={56}
              className="rounded-full bg-white/8 p-1"
            />
            <div>
              <p className="font-heading text-3xl leading-none font-semibold sm:text-4xl">
                {settings.siteTitle}
              </p>
              <p className="mt-2 text-sm text-white/55">{settings.siteTagline}</p>
            </div>
          </div>
          <Link
            href="/kontak"
            className="group inline-flex items-center gap-2 self-start border-b border-gold/50 pb-1 text-sm font-semibold tracking-[0.14em] text-gold uppercase sm:self-auto"
          >
            Ajak Kami Tampil
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className={LABEL}>Ikuti Kami</p>
            <SocialLinks
              instagramUrl={settings.instagramUrl}
              tiktokUrl={settings.tiktokUrl}
              youtubeUrl={settings.youtubeUrl}
              facebookUrl={settings.facebookUrl}
              iconClassName="size-5"
              className="gap-5 text-white/60"
            />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/45">
              Ruang berkumpul, berkarya, dan saling mengapresiasi bagi pelaku seni di
              Semarang.
            </p>
          </div>

          <nav>
            <p className={LABEL}>Jelajahi</p>
            <ul className="space-y-3 text-sm text-white/65">
              {PUBLIC_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={LABEL}>Kontak</p>
            <ul className="space-y-4 text-sm text-white/65">
              {settings.address ? (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span className="leading-relaxed">{settings.address}</span>
                </li>
              ) : null}
              {settings.phone ? (
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-gold" />
                  <a href={`tel:${settings.phone}`} className="hover:text-gold">
                    {settings.phone}
                  </a>
                </li>
              ) : null}
              {settings.email ? (
                <li className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-gold" />
                  <a href={`mailto:${settings.email}`} className="break-all hover:text-gold">
                    {settings.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {settings.siteTitle}. Seluruh hak cipta dilindungi.
          </p>
          <p className="font-heading text-sm tracking-wide text-gold/70 italic">
            &ldquo;Life is Art&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
