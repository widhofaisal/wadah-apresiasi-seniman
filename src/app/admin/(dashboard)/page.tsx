import { CalendarDays, FolderTree, Images, Megaphone, Newspaper, Users } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/db";

async function getStats() {
  const [
    newsPublished,
    newsDraft,
    categories,
    eventsUpcoming,
    galleryItems,
    members,
    banners,
  ] = await Promise.all([
    prisma.news.count({ where: { status: "PUBLISHED" } }),
    prisma.news.count({ where: { status: "DRAFT" } }),
    prisma.category.count(),
    prisma.event.count({ where: { startAt: { gte: new Date() } } }),
    prisma.galleryItem.count(),
    prisma.member.count(),
    prisma.banner.count({ where: { isActive: true } }),
  ]);
  return { newsPublished, newsDraft, categories, eventsUpcoming, galleryItems, members, banners };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const cards = [
    {
      href: "/admin/berita",
      label: "Berita",
      value: `${stats.newsPublished} terbit`,
      sub: `${stats.newsDraft} draft`,
      icon: Newspaper,
    },
    {
      href: "/admin/kategori",
      label: "Kategori",
      value: `${stats.categories}`,
      sub: "kategori berita",
      icon: FolderTree,
    },
    {
      href: "/admin/agenda",
      label: "Agenda",
      value: `${stats.eventsUpcoming}`,
      sub: "akan datang",
      icon: CalendarDays,
    },
    {
      href: "/admin/galeri",
      label: "Galeri",
      value: `${stats.galleryItems}`,
      sub: "foto & video",
      icon: Images,
    },
    {
      href: "/admin/pengurus",
      label: "Pengurus & Anggota",
      value: `${stats.members}`,
      sub: "orang terdaftar",
      icon: Users,
    },
    {
      href: "/admin/banner",
      label: "Banner",
      value: `${stats.banners}`,
      sub: "aktif di beranda",
      icon: Megaphone,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Ringkasan konten website WAPRES.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.href} href={card.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.label}
                </CardTitle>
                <card.icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{card.value}</p>
                <p className="text-xs text-muted-foreground">{card.sub}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
