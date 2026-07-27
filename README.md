# Website WAPRES (Wadah Apresiasi Seniman)

Portal media untuk WAPRES — kelompok musisi yang aktif menggelar pertunjukan di kawasan Kota Lama Semarang. Berisi situs publik (profil, berita, agenda, galeri, kontak) dan dashboard admin untuk mengelola seluruh konten.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript)
- [Prisma ORM](https://www.prisma.io) + SQLite (dev lokal)
- [Auth.js / NextAuth v5](https://authjs.dev) — autentikasi admin
- [Tailwind CSS](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) (Base UI)
- [Tiptap](https://tiptap.dev) — editor konten berita

## Menjalankan di Lokal

1. Install dependency:

   ```bash
   npm install
   ```

2. Salin `.env.example` menjadi `.env` dan sesuaikan nilainya (lihat komentar di dalam file).

3. Jalankan migrasi database & isi data awal:

   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

   Ini membuat 1 akun admin default (dari `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` di `.env`), 5 kategori berita default, dan 1 baris pengaturan situs.

4. (Opsional) Impor berita dari wapresnews.my.id — lihat bagian [Import Berita](#import-berita-dari-wapresnewsmyid).

5. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

   Buka [http://localhost:3000](http://localhost:3000) untuk situs publik, dan [http://localhost:3000/admin/login](http://localhost:3000/admin/login) untuk dashboard admin.

## Struktur Proyek

```
prisma/              skema database, migrasi, seed
scripts/              skrip impor berita
src/app/(public)/     halaman publik
src/app/admin/        dashboard admin (login + area terproteksi)
src/actions/          Server Actions (mutasi data admin)
src/components/       komponen React (admin, public, ui)
src/lib/              helper (db, auth, upload, slug, dll)
public/uploads/       file yang diunggah lewat dashboard admin
```

## Import Berita dari wapresnews.my.id

```bash
npm run import:wapresnews -- --dry-run   # review dulu, tidak menulis ke DB
npm run import:wapresnews                # jalankan sungguhan
```

Aman dijalankan berulang kali (idempotent, upsert berdasarkan slug).

## Dokumentasi Lainnya

- [PANDUAN-PENGGUNAAN.md](./PANDUAN-PENGGUNAAN.md) — cara memakai dashboard admin sehari-hari.
- [DEPLOYMENT.md](./DEPLOYMENT.md) — cara deploy ke hosting production.
