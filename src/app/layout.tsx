import type { Metadata } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

const publicSans = Public_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const SITE_DESCRIPTION =
  "WAPRES (Wadah Apresiasi Seniman) adalah kelompok musisi yang aktif menggelar pertunjukan di kawasan Kota Lama Semarang.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || "http://localhost:3000"),
  title: {
    default: "WAPRES — Wadah Apresiasi Seniman",
    template: "%s — WAPRES",
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/logo.webp",
    shortcut: "/logo.webp",
    apple: "/logo.webp",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "WAPRES — Wadah Apresiasi Seniman",
    title: "WAPRES — Wadah Apresiasi Seniman",
    description: SITE_DESCRIPTION,
    images: [{ url: "/logo.webp" }],
  },
  twitter: {
    card: "summary",
    title: "WAPRES — Wadah Apresiasi Seniman",
    description: SITE_DESCRIPTION,
    images: ["/logo.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${publicSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
