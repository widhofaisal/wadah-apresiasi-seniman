import { Footer } from "@/components/public/footer";
import { Header } from "@/components/public/header";
import { Marquee } from "@/components/public/marquee";
import { WhatsappButton } from "@/components/public/whatsapp-button";
import { getSiteSettings } from "@/lib/settings";

const TICKER = [
  "Life is Art",
  "Wadah Apresiasi Seniman",
  "Kota Lama Semarang",
  "Panggung Untuk Semua",
];

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <>
      <Header siteTitle={settings.siteTitle} />
      <main className="flex-1">{children}</main>
      <Marquee items={TICKER} />
      <Footer settings={settings} />
      {settings.whatsapp ? (
        <WhatsappButton
          phone={settings.whatsapp}
          className="fixed right-4 bottom-4 z-40 shadow-xl shadow-black/20 sm:right-6 sm:bottom-6"
        >
          <span className="hidden sm:inline">Chat via WhatsApp</span>
        </WhatsappButton>
      ) : null}
    </>
  );
}
