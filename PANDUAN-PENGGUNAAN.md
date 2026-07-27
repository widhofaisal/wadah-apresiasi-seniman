# Panduan Penggunaan Dashboard Admin WAPRES

Panduan ini untuk pengurus WAPRES yang akan mengelola konten website sehari-hari lewat dashboard admin. Tidak perlu kemampuan coding — semua dilakukan lewat form di browser.

## 0. Data Contoh (Placeholder) yang Perlu Diganti

Supaya tampilan situs mudah dievaluasi, beberapa data contoh sudah dimasukkan langsung ke database (bukan data asli WAPRES) dan **wajib diganti sebelum situs go-live**:

- **Pengurus & Anggota**: 8 nama contoh (Budi Mulyanto, Indrawati Luqyta, dkk) — ganti dengan susunan pengurus & anggota WAPRES yang sebenarnya lewat menu **Pengurus & Anggota**.
- **Pengaturan**: alamat, telepon, WhatsApp, email, dan link media sosial masih berupa contoh — perbarui lewat menu **Pengaturan** dengan data kontak asli. URL Google Maps sudah mengarah ke kawasan Kota Lama Semarang secara umum, sebaiknya diarahkan ke titik lokasi sekretariat/tempat kumpul WAPRES yang sebenarnya.
- **Agenda**: 1 contoh agenda "Panggung Apresiasi Kota Lama" — hapus atau edit lewat menu **Agenda** begitu ada jadwal pertunjukan sungguhan.

Berita (3 artikel) berasal dari hasil impor sungguhan wapresnews.my.id — itu konten asli, bukan placeholder.

## 1. Login & Ganti Password Pertama Kali

1. Buka `https://domain-anda.com/admin/login` (atau `http://localhost:3000/admin/login` saat masih di lokal).
2. Masuk dengan email & password default yang diberikan developer (lihat `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` di file `.env`).
3. **Segera ganti password** lewat menu **Ganti Password** di sidebar kiri. Masukkan password saat ini, lalu password baru (minimal 8 karakter).
4. Untuk keluar, klik **Keluar** di bagian bawah sidebar.

## 2. Kelola Berita

Menu **Berita** di sidebar.

- **Tambah Berita**: klik tombol "Tambah Berita", isi judul, ringkasan (muncul di kartu berita & hasil pencarian), pilih kategori, tulis konten lengkap di editor (bisa format teks tebal/miring, judul, daftar, kutipan, tautan, dan sisipkan gambar lewat toolbar editor), unggah gambar sampul, lalu pilih status:
  - **Draft**: belum tampil di situs publik, bisa disimpan dulu untuk dilanjutkan nanti.
  - **Terbit**: langsung tampil di halaman Berita.
- **Edit Berita**: klik ikon pensil pada baris berita di daftar.
- **Hapus Berita**: klik ikon tempat sampah, konfirmasi di dialog yang muncul.
- Bagian **SEO** (opsional) di bawah form bisa diisi untuk mengatur judul & deskripsi khusus saat dibagikan ke Google/media sosial. Jika dikosongkan, otomatis memakai judul & ringkasan berita.

## 3. Kelola Kategori Berita

Menu **Kategori**. Tambah/edit/hapus kategori yang dipakai untuk mengelompokkan berita (mis. Seni, Budaya, Ekonomi Kreatif, Media Jurnalistik). Kategori yang masih dipakai oleh berita tidak bisa dihapus — pindahkan dulu berita ke kategori lain.

## 4. Kelola Agenda

Menu **Agenda**. Isi judul kegiatan, tanggal & jam mulai (dan selesai jika ada), lokasi, deskripsi, serta poster (opsional). Status Draft/Terbit bekerja sama seperti Berita. Agenda otomatis dikelompokkan "Akan Datang" atau "Sudah Berlangsung" di halaman publik berdasarkan tanggalnya.

## 5. Kelola Galeri

Menu **Galeri**. Dua jenis item:

- **Foto**: unggah file gambar langsung.
- **Video**: tempel link YouTube (mis. `https://www.youtube.com/watch?v=xxxx`). Video tidak diunggah ke server (supaya situs tetap cepat), cukup link-nya saja.

Atur **Urutan Tampil** (angka lebih kecil tampil lebih dulu) untuk mengatur susunan di halaman Galeri.

## 6. Kelola Pengurus & Anggota

Menu **Pengurus & Anggota**. Setiap orang punya nama, jabatan, foto, bio singkat, dan kelompok:

- **Pengurus**: akan muncul di halaman **Struktur Organisasi** maupun **Pengurus & Anggota**.
- **Anggota**: hanya muncul di halaman **Pengurus & Anggota**.

Atur **Urutan Tampil** untuk mengatur susunan (mis. Ketua paling atas).

## 7. Kelola Banner

Menu **Banner**. Banner tampil sebagai slider di beranda. Isi judul, unggah gambar, tautan opsional (misal ke halaman berita tertentu), urutan tampil, dan aktifkan/nonaktifkan lewat saklar "Tampilkan di beranda" tanpa perlu menghapus datanya.

## 8. Kelola Pengaturan (Kontak, Google Maps, Media Sosial)

Menu **Pengaturan**. Ini adalah satu halaman pengaturan umum situs:

- **Identitas Situs**: nama situs & tagline yang tampil di header/footer.
- **Konten Profil**: teks untuk halaman Profil, Visi, dan Misi (satu poin misi per baris).
- **Kontak**: alamat, telepon, nomor WhatsApp (format `62xxxxxxxxxx` tanpa `+` atau spasi), email.
- **URL Embed Google Maps**: buka Google Maps → cari lokasi sekretariat/tempat latihan WAPRES → tombol **Bagikan** → **Sematkan peta** → salin nilai `src="...")` dari kode HTML yang muncul → tempel ke kolom ini.
- **Media Sosial**: link Instagram, TikTok, YouTube, Facebook. Kosongkan yang tidak ada — ikon hanya muncul untuk yang diisi.

Klik **Simpan** di bagian bawah setiap kali selesai mengubah.

## 9. Import Berita dari wapresnews.my.id

Fitur ini dijalankan lewat terminal oleh developer (bukan lewat dashboard), untuk memindahkan artikel dari situs lama `wapresnews.my.id` ke website baru:

```bash
npm run import:wapresnews -- --dry-run   # lihat dulu artikel mana yang akan diimpor
npm run import:wapresnews                # jalankan sungguhan
```

Skrip ini otomatis memilah artikel yang benar-benar tentang WAPRES dan melewati konten demo/tidak relevan dari situs sumber. **Setelah impor, tetap cek ulang lewat menu Berita** — mungkin ada judul/ringkasan yang perlu dirapikan, atau artikel yang sebaiknya di-draft/dihapus.

## 10. Catatan Jujur soal "Fitur Tambahan"

Beberapa item yang diminta di awal bergantung pada **penyedia hosting** saat website ini di-deploy ke internet, bukan sesuatu yang diatur lewat dashboard atau kode aplikasi:

- **Gratis Email Bisnis**: biasanya dibundel oleh penyedia hosting cPanel (mis. Niagahoster, Rumahweb, dsb) saat Anda membeli paket hosting + domain. Karena website ini pakai Next.js (butuh hosting Node.js), pastikan memilih penyedia yang mendukung Node.js **dan** email bisnis dalam satu paket, atau siapkan layanan email terpisah (Zoho Mail/Google Workspace) jika hosting Node.js yang dipakai tidak membundel email. Lihat [DEPLOYMENT.md](./DEPLOYMENT.md) untuk opsi lebih lanjut.
- **SSL Security (HTTPS)**: aktif otomatis di hampir semua hosting modern (Let's Encrypt/Cloudflare) begitu domain diarahkan ke server. Dari sisi kode, situs ini sudah tidak memakai alamat `http://` yang di-hardcode, jadi siap dipasangi HTTPS kapan saja.
- **SEO Friendly, Optimasi Speed, Responsive**: sudah diimplementasikan langsung di kode (lihat [DEPLOYMENT.md](./DEPLOYMENT.md) bagian SEO & Performa untuk detailnya) — tidak perlu langganan/setup tambahan.
