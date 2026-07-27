import type { Metadata } from "next";
import { PublicPageHeader } from "@/components/public/page-header";
import { getSiteSettings } from "@/lib/settings";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Visi & Misi",
  description: "Visi dan misi WAPRES (Wadah Apresiasi Seniman) Kota Lama Semarang.",
};

const DEFAULT_MISSION = [
  "Menjadi wadah berkumpul dan berkarya bagi seniman musik di Semarang.",
  "Menggelar pertunjukan seni secara rutin di kawasan Kota Lama Semarang.",
  "Mendorong apresiasi masyarakat terhadap karya seni lokal.",
  "Membangun kolaborasi antar pelaku seni dan komunitas kreatif.",
];

export default async function VisiMisiPage() {
  const settings = await getSiteSettings();
  const missionItems = settings.missionText
    ? settings.missionText.split("\n").map((line) => line.trim()).filter(Boolean)
    : DEFAULT_MISSION;

  return (
    <div>
      <PublicPageHeader eyebrow="Tentang Kami" title="Visi & Misi" />
      <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-5 sm:gap-16">
          <section className="sm:col-span-2">
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Visi
            </p>
            <p className="font-heading text-2xl leading-snug font-semibold text-balance">
              {settings.visionText ??
                "Menjadi wadah apresiasi seni musik yang menghidupkan kembali semangat kesenian di kawasan Kota Lama Semarang."}
            </p>
          </section>
          <section className="sm:col-span-3">
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Misi
            </p>
            <ol className="space-y-5">
              {missionItems.map((item, index) => (
                <li key={index} className="flex gap-4 border-b border-border pb-5">
                  <span className="font-heading text-2xl leading-none font-semibold text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-0.5 text-foreground/90">{item}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
