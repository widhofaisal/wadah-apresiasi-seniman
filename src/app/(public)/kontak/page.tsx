import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { MapEmbed } from "@/components/public/map-embed";
import { PublicPageHeader } from "@/components/public/page-header";
import { SocialLinks } from "@/components/public/social-links";
import { WhatsappButton } from "@/components/public/whatsapp-button";
import { getSiteSettings } from "@/lib/settings";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi WAPRES (Wadah Apresiasi Seniman) Kota Lama Semarang.",
};

export default async function KontakPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <PublicPageHeader
        eyebrow="Terhubung"
        title="Kontak"
        description="Ada pertanyaan atau ingin berkolaborasi? Hubungi kami."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-8">
          <ul className="space-y-5">
            {settings.address ? (
              <li className="flex items-start gap-4 border-b border-border pb-5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-foreground/90">{settings.address}</span>
              </li>
            ) : null}
            {settings.phone ? (
              <li className="flex items-center gap-4 border-b border-border pb-5">
                <Phone className="size-5 shrink-0 text-primary" />
                <a href={`tel:${settings.phone}`} className="text-foreground/90 hover:underline">
                  {settings.phone}
                </a>
              </li>
            ) : null}
            {settings.email ? (
              <li className="flex items-center gap-4 border-b border-border pb-5">
                <Mail className="size-5 shrink-0 text-primary" />
                <a
                  href={`mailto:${settings.email}`}
                  className="text-foreground/90 hover:underline"
                >
                  {settings.email}
                </a>
              </li>
            ) : null}
          </ul>

          {settings.whatsapp ? (
            <WhatsappButton phone={settings.whatsapp} />
          ) : null}

          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Ikuti Kami
            </p>
            <SocialLinks
              instagramUrl={settings.instagramUrl}
              tiktokUrl={settings.tiktokUrl}
              youtubeUrl={settings.youtubeUrl}
              facebookUrl={settings.facebookUrl}
              iconClassName="size-6"
            />
          </div>
        </div>

        {settings.mapEmbedUrl ? (
          <MapEmbed src={settings.mapEmbedUrl} />
        ) : (
          <div className="flex aspect-video items-center justify-center border border-border bg-muted text-sm text-muted-foreground">
            Peta lokasi belum diatur.
          </div>
        )}
      </div>
    </div>
  );
}
