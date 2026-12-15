# TK Dharma Wanita Persatuan Medalem

Website resmi dan portal akademik **TK Dharma Wanita Persatuan Medalem** (NPSN `20563477` • Akreditasi `B`, Desa Medalem RT 03 / RW 01, Kec. Tulangan, Kab. Sidoarjo, Jawa Timur).

Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, dan **Neon Serverless PostgreSQL** untuk deployment di **Vercel**.

## Fitur Utama

- **Beranda Sekolah (`/`):** Profil sekolah, program pembelajaran (Membaca, Keterampilan, Berhitung), pengumuman barang bawaan, profil tenaga pendidik, galeri dokumentasi kegiatan, lokasi peta, dan tautan Instagram resmi (`@tkdwpmedalem`).
- **Portal Orang Tua & Siswa (`/login` → `/siswa`):** Biodata & data tumbuh kembang anak, rapor evaluasi mingguan, checklist barang bawaan, dan dokumentasi kegiatan sekolah.
- **Dashboard Guru (`/guru/login` → `/guru`):** Pengelolaan evaluasi mingguan siswa, pengumuman barang bawaan, dan informasi kegiatan sekolah.
- **Panel Admin Sekolah (`/admin/login` → `/admin`):** Monitoring data sekolah serta manajemen data peserta didik dan tenaga pendidik.

## Menjalankan di Lokal

1. Salin `.env.example` menjadi `.env.local` dan isi `DATABASE_URL` dari Neon PostgreSQL.
2. Install dependencies & inisialisasi database:
   ```bash
   npm install
   npm run db:setup
   ```
3. Jalankan server lokal:
   ```bash
   npm run dev
   ```

## Deploy ke Vercel

Hubungkan repository ini ke **Vercel**, tambahkan environment variable `DATABASE_URL` (connection string pooled Neon PostgreSQL), lalu klik **Deploy**.
