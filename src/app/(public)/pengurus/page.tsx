import type { Metadata } from "next";
import { MemberCard } from "@/components/public/member-card";
import { PublicPageHeader } from "@/components/public/page-header";
import { prisma } from "@/lib/db";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Pengurus & Anggota",
  description: "Profil pengurus dan anggota WAPRES (Wadah Apresiasi Seniman).",
};

export default async function PengurusAnggotaPage() {
  const members = await prisma.member.findMany({ orderBy: [{ group: "asc" }, { order: "asc" }] });
  const pengurus = members.filter((m) => m.group === "PENGURUS");
  const anggota = members.filter((m) => m.group === "ANGGOTA");

  return (
    <div>
      <PublicPageHeader
        eyebrow="Tentang Kami"
        title="Pengurus & Anggota"
        description="Kenali para seniman di balik WAPRES."
      />
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:py-20">
        {pengurus.length > 0 ? (
          <section>
            <p className="mb-6 border-b border-border pb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Pengurus
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {pengurus.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        ) : null}

        {anggota.length > 0 ? (
          <section>
            <p className="mb-6 border-b border-border pb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Anggota
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {anggota.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        ) : null}

        {members.length === 0 ? (
          <p className="text-center text-muted-foreground">
            Data pengurus dan anggota belum tersedia.
          </p>
        ) : null}
      </div>
    </div>
  );
}
