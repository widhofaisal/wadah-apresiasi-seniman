import "dotenv/config";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import { slugify } from "../src/lib/slug";

/**
 * One-off import from https://wapresnews.my.id/ (WordPress) via its public
 * REST API. Run `npm run import:wapresnews -- --dry-run` first to review the
 * include/skip decisions, then run without the flag to write to the DB.
 * Re-running is safe (idempotent upsert by slug).
 */

const SOURCE = "https://wapresnews.my.id";
const DRY_RUN = process.argv.includes("--dry-run");

// Known non-WAPRES demo/boilerplate content on the source site — always skipped.
const SLUG_BLACKLIST = new Set(["craft-amazing-blogs"]);

// Source categories that are actually about WAPRES activities.
const CATEGORY_WHITELIST = new Set(["Seni", "Budaya", "Ekonomi Kreatif", "Media Jurnalistik"]);

const KEYWORD_FALLBACK = /wapres|wadah apresiasi seniman|kota lama|semarang/i;

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL || "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

type WpCategory = { id: number; name: string };
type WpPost = {
  id: number;
  date_gmt: string;
  slug: string;
  link: string;
  status: string;
  categories: number[];
  featured_media: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
};
type WpMedia = { source_url: string };

const ENTITY_MAP: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#039;": "'",
  "&#8217;": "’",
  "&#8216;": "‘",
  "&#8220;": "“",
  "&#8221;": "”",
  "&#8211;": "–",
  "&#8212;": "—",
  "&nbsp;": " ",
};

function decodeEntities(input: string): string {
  return input.replace(/&(amp|lt|gt|quot|#039|#8217|#8216|#8220|#8221|#8211|#8212|nbsp);/g, (m) => ENTITY_MAP[m] ?? m);
}

function stripHtml(input: string): string {
  return decodeEntities(input.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

async function fetchAllPosts(): Promise<WpPost[]> {
  const posts: WpPost[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const res = await fetch(`${SOURCE}/wp-json/wp/v2/posts?per_page=50&page=${page}`);
    if (!res.ok) {
      if (res.status === 400 && page > 1) break; // past last page
      throw new Error(`Failed to fetch posts page ${page}: ${res.status}`);
    }
    totalPages = Number(res.headers.get("X-WP-TotalPages") ?? "1");
    posts.push(...((await res.json()) as WpPost[]));
    page += 1;
  } while (page <= totalPages);

  return posts;
}

async function fetchCategories(): Promise<Map<number, string>> {
  const res = await fetch(`${SOURCE}/wp-json/wp/v2/categories?per_page=100`);
  if (!res.ok) throw new Error(`Failed to fetch categories: ${res.status}`);
  const categories = (await res.json()) as WpCategory[];
  return new Map(categories.map((c) => [c.id, c.name]));
}

async function fetchFeaturedImageUrl(mediaId: number): Promise<string | null> {
  if (!mediaId) return null;
  try {
    const res = await fetch(`${SOURCE}/wp-json/wp/v2/media/${mediaId}`);
    if (!res.ok) return null;
    const media = (await res.json()) as WpMedia;
    return media.source_url ?? null;
  } catch {
    return null;
  }
}

async function downloadImage(url: string, slug: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const ext = path.extname(new URL(url).pathname) || ".jpg";
    const filename = `${slug}${ext}`;
    const dir = path.join(process.cwd(), "public", "uploads", "news");
    await mkdir(dir, { recursive: true });
    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(path.join(dir, filename), buffer);
    return `/uploads/news/${filename}`;
  } catch {
    return null;
  }
}

function decideRelevance(
  post: WpPost,
  categoryNames: string[],
): { include: boolean; reason: string } {
  if (SLUG_BLACKLIST.has(post.slug)) {
    return { include: false, reason: "slug ada di blacklist demo/generic" };
  }

  const hasWhitelistedCategory = categoryNames.some((name) => CATEGORY_WHITELIST.has(name));
  const text = `${post.title.rendered} ${post.content.rendered}`;
  const matchesKeyword = KEYWORD_FALLBACK.test(stripHtml(text));

  if (hasWhitelistedCategory) {
    return { include: true, reason: `kategori relevan: ${categoryNames.join(", ")}` };
  }
  if (matchesKeyword) {
    return { include: true, reason: "cocok keyword WAPRES/Kota Lama/Semarang" };
  }
  return { include: false, reason: "kategori tidak relevan & tidak ada keyword WAPRES" };
}

async function main() {
  console.log(`Mengambil data dari ${SOURCE} ...`);
  const [categoryMap, posts] = await Promise.all([fetchCategories(), fetchAllPosts()]);
  console.log(`Ditemukan ${posts.length} post.\n`);

  const localCategories = await prisma.category.findMany();
  const localCategoryByName = new Map(localCategories.map((c) => [c.name, c]));
  const fallbackCategory = localCategoryByName.get("Umum") ?? localCategories[0];

  let includedCount = 0;
  let skippedCount = 0;

  for (const post of posts) {
    const categoryNames = post.categories.map((id) => categoryMap.get(id) ?? "Uncategorized");
    const { include, reason } = decideRelevance(post, categoryNames);
    const title = decodeEntities(post.title.rendered);

    console.log(`${include ? "[INCLUDE]" : "[SKIP]   "} ${title}`);
    console.log(`          kategori sumber: ${categoryNames.join(", ")} | alasan: ${reason}`);

    if (!include) {
      skippedCount += 1;
      continue;
    }
    includedCount += 1;

    if (DRY_RUN) continue;

    const matchedCategoryName = categoryNames.find((name) => CATEGORY_WHITELIST.has(name));
    const category = (matchedCategoryName && localCategoryByName.get(matchedCategoryName)) || fallbackCategory;

    const excerpt = stripHtml(post.excerpt.rendered).slice(0, 280) || title.slice(0, 200);
    const slug = slugify(post.slug || title);

    const featuredUrl = await fetchFeaturedImageUrl(post.featured_media);
    const coverImage = featuredUrl ? await downloadImage(featuredUrl, slug) : null;

    await prisma.news.upsert({
      where: { slug },
      update: {
        title,
        excerpt,
        content: post.content.rendered,
        categoryId: category.id,
        coverImage: coverImage ?? undefined,
        sourceUrl: post.link,
      },
      create: {
        title,
        slug,
        excerpt,
        content: post.content.rendered,
        categoryId: category.id,
        coverImage,
        status: "PUBLISHED",
        publishedAt: new Date(post.date_gmt + "Z"),
        source: "IMPORTED",
        sourceUrl: post.link,
      },
    });
  }

  console.log(`\nRingkasan: ${includedCount} artikel disertakan, ${skippedCount} dilewati.`);
  if (DRY_RUN) {
    console.log("Mode --dry-run: tidak ada perubahan ke database.");
  } else {
    console.log("Selesai. Review hasil impor di /admin/berita sebelum dipublikasikan lebih lanjut.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
