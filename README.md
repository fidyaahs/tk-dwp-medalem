# TK Dharma Wanita Persatuan Medalem — Web & Portal Akademik

Website sekolah dan portal akademik terpadu untuk **TK Dharma Wanita Persatuan Medalem**, dibangun menggunakan **Next.js (App Router + Route Handlers API)**, **TypeScript**, **Tailwind CSS**, dan **Neon Serverless PostgreSQL** agar siap langsung di-deploy ke **Vercel**.

---

## Fitur Utama

1. **Halaman Publik (Landing Page Modern)**
   - Profil sekolah, visi pembelajaran PAUD, pilar kurikulum, ragam aktivitas harian.
   - Daftar kegiatan sekolah terbaru & pengumuman barang bawaan yang terhubung langsung dengan input Guru.
   - Profil tenaga pendidik (terhubung langsung dengan data Guru di Admin).
   - Galeri foto kegiatan dengan *Lightbox* interaktif & formulir kontak/PPDB.
2. **Portal Orang Tua & Siswa (`/siswa`)**
   - Biodata siswa & pantauan tumbuh kembang fisik (tinggi & berat badan).
   - **Rapor Evaluasi Mingguan** lengkap dengan grafik capaian per aspek dan predikat PAUD (`BSB`, `BSH`, `MB`).
   - **Checklist Barang Bawaan** interaktif bagi orang tua murid.
   - Dokumentasi lengkap kegiatan sekolah.
3. **Dashboard Guru (`/guru`)**
   - CRUD **Nilai Evaluasi Mingguan** siswa.
   - CRUD **Pengumuman Barang Bawaan**.
   - CRUD **Informasi Kegiatan** beserta unggah foto dokumentasi (dilengkapi kompresi gambar otomatis ke PostgreSQL).
4. **Panel Admin Sekolah (`/admin`)**
   - Monitor ringkasan sekolah, kegiatan, dan barang bawaan.
   - CRUD **Data Induk Siswa** (termasuk NISN, kelas, TB/BB, data orang tua, dan foto).
   - CRUD **Data Tenaga Pendidik (Guru)**.

---

## Akun Awal Siap Coba

Di halaman `/login`, tersedia tombol **Isi Otomatis (1-Klik)** atau gunakan akun berikut:

| Peran | Identitas (NISN / NIP / User) | Password |
| :--- | :--- | :--- |
| **Orang Tua / Siswa** | `1010` | `siswa123` |
| **Guru** | `19860412` | `guru123` |
| **Admin Sekolah** | `admin` | `123` |

---

## Cara Menjalankan di Komputer Lokal

1. Pastikan file `.env.local` berisi `DATABASE_URL` dari **Neon Console** (atau PostgreSQL lokal):
   ```env
   DATABASE_URL="postgresql://neondb_owner:password@ep-xxxx-pooler.ap-southeast-1.aws.neon.tech/db_tk_medalem?sslmode=require"
   ```
2. Install dependencies & inisialisasi tabel beserta data awal ke PostgreSQL/Neon:
   ```bash
   npm install
   npm run db:setup
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` di browser.

---

## Cara Deploy ke Vercel dengan Neon PostgreSQL

1. Upload repository ini ke **GitHub**.
2. Buka [https://vercel.com/new](https://vercel.com/new) dan pilih repository project ini.
3. Pada bagian **Environment Variables** di Vercel, tambahkan variabel:
   - **Key**: `DATABASE_URL`
   - **Value**: Connection string pooled dari Neon Console kamu (`postgresql://...neon.tech/db_tk_medalem?sslmode=require...`)
4. Klik **Deploy** — selesai! Aplikasi di Vercel langsung terhubung ke database Neon PostgreSQL kamu.
