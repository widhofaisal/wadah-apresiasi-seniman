import type { Metadata } from "next";
import { MemberCard } from "@/components/public/member-card";
import { PublicPageHeader } from "@/components/public/page-header";
import { prisma } from "@/lib/db";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Struktur Organisasi",
  description: "Struktur organisasi pengurus WAPRES (Wadah Apresiasi Seniman).",
};

export default async function StrukturOrganisasiPage() {
  const pengurus = await prisma.member.findMany({
    where: { group: "PENGURUS" },
    orderBy: { order: "asc" },
  });

  return (
    <div>
      <PublicPageHeader
        eyebrow="Tentang Kami"
        title="Struktur Organisasi"
        description="Susunan pengurus yang menggerakkan kegiatan WAPRES."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        {pengurus.length === 0 ? (
          <p className="text-center text-muted-foreground">
            Data struktur organisasi belum tersedia.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {pengurus.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
