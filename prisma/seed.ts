import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const DEFAULT_CATEGORIES = [
  { name: "Seni", slug: "seni" },
  { name: "Budaya", slug: "budaya" },
  { name: "Ekonomi Kreatif", slug: "ekonomi-kreatif" },
  { name: "Media Jurnalistik", slug: "media-jurnalistik" },
  { name: "Umum", slug: "umum" },
];

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL || "admin@wapres.local";
  const password = process.env.SEED_ADMIN_PASSWORD || "change-this-password";
  const name = process.env.SEED_ADMIN_NAME || "Admin WAPRES";
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: { email, passwordHash, name },
  });
  console.log(`Admin user ready: ${email}`);

  for (const category of DEFAULT_CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category,
    });
  }
  console.log(`Seeded ${DEFAULT_CATEGORIES.length} default categories`);

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      siteTitle: "WAPRES",
      siteTagline: "Wadah Apresiasi Seniman",
      aboutText:
        "WAPRES (Wadah Apresiasi Seniman) adalah kelompok musisi yang aktif menggelar pertunjukan di kawasan Kota Lama Semarang.",
    },
  });
  console.log("Site settings ready");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
