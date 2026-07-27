import type { Metadata } from "next";
import { PublicPageHeader } from "@/components/public/page-header";
import { getSiteSettings } from "@/lib/settings";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Profil WAPRES",
  description: "Profil dan sejarah WAPRES (Wadah Apresiasi Seniman) Kota Lama Semarang.",
};

export default async function ProfilPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <PublicPageHeader eyebrow="Tentang Kami" title="Profil WAPRES" description={settings.siteTagline} />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
        <div className="text-lg leading-relaxed whitespace-pre-line text-foreground/90 first-letter:font-heading first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:leading-[0.85] first-letter:font-semibold first-letter:text-primary">
          {settings.aboutText ??
            "WAPRES (Wadah Apresiasi Seniman) adalah kelompok musisi yang aktif menggelar pertunjukan di kawasan Kota Lama Semarang. Kami hadir sebagai ruang berkumpul dan berkarya bagi para pelaku seni untuk saling mengapresiasi, berkolaborasi, dan memperkenalkan karya seni kepada masyarakat luas."}
        </div>
      </div>
    </div>
  );
}
