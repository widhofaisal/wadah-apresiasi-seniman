# Panduan Deploy ke Production

Proyek ini dikembangkan secara lokal dengan SQLite. Dokumen ini menjelaskan langkah-langkah yang perlu disiapkan saat website akan dipindahkan ke hosting sungguhan.

## 1. Pilih Hosting

Website ini adalah aplikasi **Next.js full-stack (Node.js)**, bukan situs statis atau PHP — jadi butuh hosting yang menjalankan proses Node.js terus-menerus, bukan sekadar shared hosting cPanel biasa. Opsi yang umum dipakai:

- **VPS** (mis. dari provider lokal atau DigitalOcean/Vultr/dsb) + [PM2](https://pm2.keymetrics.io) untuk menjaga proses `next start` tetap berjalan + Nginx sebagai reverse proxy & SSL.
- **Platform Node.js-native** (mis. Vercel, atau layanan sejenis) — build & deploy otomatis dari repo Git, SSL otomatis, tapi filesystem upload lokal (`public/uploads`) **tidak persist** di platform serverless — wajib pindah ke object storage (lihat bagian 4).
- **Hosting Indonesia yang sudah mendukung Node.js** (beberapa provider seperti Niagahoster/Rumahweb kini punya paket Node.js hosting) — cek juga apakah paketnya membundel email bisnis, supaya kebutuhan "Gratis Email Bisnis" ikut terpenuhi dalam satu paket.

## 2. Environment Variables

Set variabel berikut di hosting (jangan commit `.env` berisi rahasia ke Git):

| Variabel | Keterangan |
|---|---|
| `DATABASE_URL` | Connection string database production (lihat bagian 3) |
| `AUTH_SECRET` | Generate baru khusus production: `openssl rand -base64 32` — **jangan pakai nilai dev** |
| `NEXTAUTH_URL` | URL domain production, mis. `https://wapres-semarang.id` |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` / `SEED_ADMIN_NAME` | Hanya dipakai sekali saat `prisma db seed` — boleh dihapus dari env setelah akun admin pertama dibuat |

> Catatan: login admin sudah diuji berfungsi normal pada `npm run build && npm run start` (mode production) di lingkungan development ini — konfigurasi `trustHost: true` di `src/lib/auth.config.ts` sudah mengaktifkan ini untuk hosting self-hosted (bukan Vercel). Pastikan saja `NEXTAUTH_URL` diisi sesuai domain final sebelum go-live.

## 3. Migrasi Database: SQLite → PostgreSQL/MySQL

SQLite cocok untuk dev lokal, tapi untuk production disarankan pindah ke PostgreSQL atau MySQL (lebih tahan concurrent write, mudah di-backup oleh provider).

1. Siapkan database PostgreSQL/MySQL dari provider hosting (atau layanan seperti Neon/PlanetScale/Prisma Postgres).
2. Ubah `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql" // atau "mysql"
   }
   ```
3. Ganti driver adapter di `src/lib/db.ts` (dan `prisma/seed.ts`, `scripts/import-wapresnews.ts`) dari `@prisma/adapter-better-sqlite3` ke adapter yang sesuai:
   - PostgreSQL: `npm install @prisma/adapter-pg pg`, lalu `new PrismaPg({ connectionString: process.env.DATABASE_URL })`.
   - MySQL: `npm install @prisma/adapter-mariadb mariadb`.
4. Set `DATABASE_URL` ke connection string production.
5. Jalankan migrasi ke database baru:
   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```
6. Jalankan lagi `npm run import:wapresnews` jika ingin memuat ulang berita hasil impor ke database production (atau migrasikan datanya langsung dari SQLite dev jika sudah dirapikan).

## 4. Upload Gambar: dari Filesystem Lokal ke Object Storage

Saat ini file yang diunggah lewat dashboard admin (cover berita, poster agenda, foto galeri, dsb) disimpan langsung di folder `public/uploads/` di server (lihat `src/lib/upload.ts`). Ini cukup untuk VPS yang filesystem-nya persisten, **tapi tidak cocok** untuk platform serverless/edge (file akan hilang saat redeploy).

Jika hosting yang dipakai tidak menjamin filesystem persisten, upgrade `src/lib/upload.ts` agar meng-upload ke object storage (mis. Cloudflare R2, AWS S3, atau layanan sejenis) dan menyimpan URL publiknya ke database, bukan path lokal.

## 5. SSL (HTTPS)

Kode aplikasi sudah tidak memiliki alamat `http://` yang di-hardcode — semua aset pakai path relatif atau `next/image`. Aktivasi HTTPS sepenuhnya tergantung provider hosting:

- Kebanyakan hosting modern menyediakan SSL gratis otomatis (Let's Encrypt) begitu domain diarahkan ke server mereka.
- Jika pakai VPS + Nginx manual, gunakan [Certbot](https://certbot.eff.org) untuk memasang sertifikat Let's Encrypt.
- Setelah SSL aktif, pastikan `NEXTAUTH_URL` memakai `https://`.

## 6. Email Bisnis Gratis

Ini murni fitur dari provider hosting (biasanya via cPanel/Webmail), bukan sesuatu yang diatur oleh kode aplikasi Next.js. Saat memilih hosting, cek apakah paketnya membundel email bisnis (`nama@domainanda.com`). Jika hosting Node.js yang dipilih tidak membundelnya, pertimbangkan layanan email terpisah seperti Zoho Mail (gratis untuk domain sendiri, kuota terbatas) atau Google Workspace (berbayar).

## 7. SEO & Performa — Apa yang Sudah Diimplementasikan di Kode

- `sitemap.xml` (`src/app/sitemap.ts`) dan `robots.txt` (`src/app/robots.ts`) otomatis ter-generate, termasuk seluruh berita & agenda yang berstatus Terbit.
- Setiap halaman punya `<title>`/`<meta description>`/Open Graph yang relevan (`generateMetadata`), termasuk halaman detail berita & agenda.
- Halaman admin diberi `robots: noindex` agar tidak ter-index mesin pencari.
- Semua gambar pakai `next/image` (otomatis dioptimasi & lazy-load) dengan teks alternatif.
- Video di halaman Galeri memakai thumbnail YouTube yang baru memuat iframe setelah diklik (bukan auto-load), supaya halaman tetap ringan.
- Berita, agenda, dan halaman terkait memakai *Incremental Static Regeneration* (`revalidate`) supaya cepat tapi tetap update otomatis.

Yang perlu dicek ulang setelah deploy: jalankan Google PageSpeed Insights / Lighthouse pada domain production untuk memverifikasi skor performa & SEO di kondisi jaringan sungguhan.

## 8. Checklist Sebelum Go-Live

- [ ] `AUTH_SECRET` production sudah unik (bukan nilai dev) dan dirahasiakan.
- [ ] Password admin default sudah diganti (lihat [PANDUAN-PENGGUNAAN.md](./PANDUAN-PENGGUNAAN.md)).
- [ ] `DATABASE_URL` mengarah ke database production, migrasi (`prisma migrate deploy`) sudah dijalankan.
- [ ] `npm run build` sukses tanpa error di lingkungan yang akan dipakai deploy.
- [ ] Domain sudah diarahkan (DNS) dan SSL aktif (`https://`).
- [ ] Isi ulang/rapikan data di menu **Pengaturan** (kontak, Google Maps, media sosial) dengan data asli.
- [ ] Review hasil import berita di menu **Berita**.
