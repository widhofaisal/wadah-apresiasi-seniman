import {
  CalendarDays,
  FolderTree,
  Images,
  KeyRound,
  LayoutDashboard,
  Megaphone,
  Newspaper,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export type AdminNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
};

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/berita", label: "Berita", icon: Newspaper },
  { href: "/admin/kategori", label: "Kategori", icon: FolderTree },
  { href: "/admin/agenda", label: "Agenda", icon: CalendarDays },
  { href: "/admin/galeri", label: "Galeri", icon: Images },
  { href: "/admin/pengurus", label: "Pengurus & Anggota", icon: Users },
  { href: "/admin/banner", label: "Banner", icon: Megaphone },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
  { href: "/admin/ganti-password", label: "Ganti Password", icon: KeyRound },
];
