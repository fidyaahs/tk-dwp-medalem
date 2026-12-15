"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSchool } from "@/context/SchoolContext";
import { formatTanggalIndonesia } from "@/lib/image-helper";
import {
  BookOpen,
  Palette,
  Calculator,
  HeartHandshake,
  Calendar,
  PackageCheck,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Instagram,
  Clock,
  Send,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ShieldCheck,
  Star,
  ExternalLink,
} from "lucide-react";

const GALLERY_ITEMS = [
  {
    src: "/uploads/dokumentasi/kegiatan-4.jpeg",
    title: "Manasik Haji",
    category: "Karakter & Keagamaan",
  },
  {
    src: "/uploads/dokumentasi/kegiatan-6.jpeg",
    title: "Periksa Gigi",
    category: "Kesehatan & Gizi",
  },
  {
    src: "/uploads/dokumentasi/kegiatan-3.jpeg",
    title: "Outbound",
    category: "Olahraga & Outbound",
  },
  {
    src: "/uploads/dokumentasi/kegiatan-2.jpeg",
    title: "Kelas Mewarnai",
    category: "Kreativitas & Seni",
  },
  {
    src: "/uploads/dokumentasi/kegiatan-5.jpeg",
    title: "Senam Ceria",
    category: "Motorik & Kebersamaan",
  },
  {
    src: "/uploads/dokumentasi/kegiatan-1.jpeg",
    title: "Keceriaan Bersama Ibu Guru",
    category: "Keluarga TK DWP Medalem",
  },
];

const DAILY_ACTIVITIES = [
  { img: "/images/activities1.png", label: "Membaca Cerita" },
  { img: "/images/activities2.png", label: "Permainan Edukatif" },
  { img: "/images/activities3.png", label: "Mengenal Huruf" },
  { img: "/images/activities4.png", label: "Olahraga & Senam" },
  { img: "/images/activities5.png", label: "Berhitung Ceria" },
  { img: "/images/activities6.png", label: "Eksplorasi Alam" },
  { img: "/images/activities7.png", label: "Seni & Melukis" },
  { img: "/images/activities8.png", label: "Musik & Bernyanyi" },
];

export default function HomePage() {
  const { db } = useSchool();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    nama: "",
    telepon: "",
    subjek: "Pendaftaran Siswa Baru (PPDB)",
    pesan: "",
  });
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactForm({
        nama: "",
        telepon: "",
        subjek: "Pendaftaran Siswa Baru (PPDB)",
        pesan: "",
      });
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-cream">
      <Navbar />

      <main className="flex-1">
        {/* ================= HERO SECTION ================= */}
        <section
          id="home"
          className="relative overflow-hidden bg-playful-grid pt-8 pb-12 lg:pt-12 lg:pb-16"
        >
          {/* Soft ambient blobs */}
          <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-200/40 blur-3xl" />
          <div className="pointer-events-none absolute top-20 -right-24 w-96 h-96 rounded-full bg-rose-200/40 blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 space-y-6">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.15]">
                  Langkah Awal Anak Tumbuh{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500">
                    Ceria, Kreatif
                  </span>{" "}
                  & Berakhlak Mulia
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Selamat datang di{" "}
                  <strong className="text-slate-800">
                    TK Dharma Wanita Persatuan Medalem
                  </strong>
                  . Kami menghadirkan suasana belajar sambil bermain yang aman,
                  hangat, serta terintegrasi dengan{" "}
                  <span className="font-semibold text-amber-700">
                    Portal Rapor & Kegiatan Digital
                  </span>{" "}
                  agar Ayah & Bunda dapat memantau perkembangan buah hati setiap
                  minggu.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-bold text-base shadow-lg shadow-amber-200/80 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                  >
                    <span>Buka Portal Orang Tua & Guru</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <a
                    href="#education"
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-white border-2 border-amber-200 text-slate-700 font-bold text-base hover:border-amber-400 hover:bg-amber-50/50 transition-all"
                  >
                    <span>Lihat Program Belajar</span>
                  </a>
                </div>

                {/* Quick Trust Stats */}
                <div className="pt-6 grid grid-cols-3 gap-4 max-w-lg border-t border-amber-200/60">
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-amber-600">
                      Akreditasi B
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">
                      NPSN 20563477 • TK A & B
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-rose-500">
                      {db.guru.length} Pendidik
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">
                      Sabar & Berpengalaman
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-600">
                      Digital
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">
                      Rapor Evaluasi Mingguan
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Hero Illustration */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="rounded-[2.5rem] bg-gradient-to-br from-amber-100 via-white to-rose-100 p-6 sm:p-8 shadow-soft border border-white">
                    <img
                      src="/images/home.png"
                      alt="Anak-anak belajar ceria di TK Dharma Wanita Persatuan Medalem"
                      className="w-full h-auto object-contain animate-float-slow drop-shadow-md"
                    />
                  </div>

                  {/* Floating Badge Top Left */}
                  <div className="hidden sm:flex items-center gap-3 absolute -top-4 -left-6 bg-white px-4 py-3 rounded-2xl shadow-card border border-amber-100">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        Lingkungan Aman
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Ramah Tumbuh Kembang
                      </p>
                    </div>
                  </div>

                  {/* Floating Badge Bottom Right */}
                  <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -right-4 bg-white px-4 py-3 rounded-2xl shadow-card border border-rose-100">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                      <Star className="w-5 h-5 fill-amber-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        Pantauan Orang Tua
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Rapor & Barang Bawaan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TENTANG KAMI ================= */}
        <section id="about" className="py-12 lg:py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-[2rem] bg-gradient-to-tr from-rose-50 via-amber-50 to-sky-50 p-6 border border-amber-100 shadow-card">
                  <img
                    src="/images/about%20us.png"
                    alt="Tentang TK Dharma Wanita Persatuan Medalem"
                    className="w-full h-auto object-contain rounded-2xl"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
                  Tentang Sekolah Kami
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                  Exploring, Growing, And{" "}
                  <span className="text-rose-500">Thriving Together</span>
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Di <strong>TK Dharma Wanita Persatuan Medalem</strong>{" "}
                  (NPSN 20563477 • Terakreditasi B, Desa Medalem, Kec. Tulangan,
                  Kab. Sidoarjo), setiap hari menjadi momen belajar yang
                  bermakna di bawah naungan Yayasan Dharma Wanita Persatuan
                  Sidoarjo. Bersama para pendidik yang peduli dan lingkungan
                  belajar yang aman, anak-anak siap mengembangkan potensi penuh
                  mereka dengan cara yang ceria dan penuh kasih.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {[
                    {
                      title: "Belajar Sambil Bermain",
                      desc: "Metode interaktif yang menumbuhkan rasa ingin tahu alami anak tanpa tekanan.",
                    },
                    {
                      title: "Pendidikan Karakter & Adab",
                      desc: "Pembiasaan sopan santun, doa harian, kemandirian, dan kepedulian sosial.",
                    },
                    {
                      title: "Komunikasi Terbuka dengan Wali",
                      desc: "Laporan evaluasi mingguan dan pengumuman barang bawaan langsung di portal.",
                    },
                    {
                      title: "stimulasi Motorik Seimbang",
                      desc: "Kegiatan seni, olahraga pagi, permainan edukatif, dan pengenalan alam.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-brand-cream border border-amber-100 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm capitalize">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROGRAM PEMBELAJARAN ================= */}
        <section
          id="education"
          className="py-12 lg:py-14 bg-gradient-to-b from-amber-50/60 to-brand-cream"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-9 space-y-2.5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
                Kurikulum & Program Belajar
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                Pilar Pembelajaran <span className="text-amber-500">Kami</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Setiap kegiatan dirancang sesuai tahapan usia anak agar siap
                melanjutkan ke jenjang Sekolah Dasar dengan percaya diri dan
                gembira.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Membaca & Literasi",
                  desc: "Kegiatan membaca di TK Dharma Wanita Persatuan dirancang untuk menumbuhkan kecintaan anak-anak terhadap buku dan literasi sejak dini melalui pengenalan huruf dan bercerita.",
                  img: "/images/education1.png",
                  icon: BookOpen,
                  cardBg: "from-rose-500 to-pink-500",
                  badge: "Bahasa & Komunikasi",
                },
                {
                  title: "Keterampilan & Seni",
                  desc: "Program keterampilan kami menawarkan berbagai aktivitas untuk mengembangkan motorik halus dan kreativitas anak, mulai dari mewarnai, menggunting, hingga hasta karya.",
                  img: "/images/education2.png",
                  icon: Palette,
                  cardBg: "from-amber-500 to-orange-500",
                  badge: "Kreativitas & Motorik",
                },
                {
                  title: "Berhitung & Logika",
                  desc: "Kami membantu anak-anak memahami konsep dasar matematika melalui kegiatan berhitung yang menyenangkan, pengenalan angka, dan eksplorasi bentuk di sekitar anak.",
                  img: "/images/education3.png",
                  icon: Calculator,
                  cardBg: "from-sky-500 to-cyan-500",
                  badge: "Kognitif & Numerasi",
                },
              ].map((prog) => {
                const IconComponent = prog.icon;
                return (
                  <div
                    key={prog.title}
                    className="group rounded-3xl bg-white border border-slate-100 shadow-card hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                  >
                    <div
                      className={`p-6 bg-gradient-to-br ${prog.cardBg} text-white relative`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold">
                          {prog.badge}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                          <IconComponent className="w-5 h-5" />
                        </div>
                      </div>
                      <h3 className="font-display text-2xl font-bold">
                        {prog.title}
                      </h3>
                      <p className="text-sm text-white/90 mt-2 leading-relaxed">
                        {prog.desc}
                      </p>
                    </div>
                    <div className="p-6 bg-white flex-1 flex items-center justify-center">
                      <img
                        src={prog.img}
                        alt={prog.title}
                        className="h-48 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 8 Daily Activities Strip */}
            <div className="mt-10 bg-white rounded-3xl p-6 border border-amber-100 shadow-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Ragam Aktivitas Harian Anak
                  </h3>
                  <p className="text-sm text-slate-500">
                    Kegiatan variatif setiap minggu agar anak selalu antusias
                    berangkat ke sekolah
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">
                  <HeartHandshake className="w-4 h-4" />
                  Pendampingan Penuh Kasih
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
                {DAILY_ACTIVITIES.map((act) => (
                  <div
                    key={act.label}
                    className="p-4 rounded-2xl bg-brand-cream hover:bg-amber-50 border border-amber-100/80 text-center transition-all hover:-translate-y-1"
                  >
                    <img
                      src={act.img}
                      alt={act.label}
                      className="w-12 h-12 mx-auto object-contain mb-3"
                    />
                    <p className="text-xs font-bold text-slate-700 leading-snug">
                      {act.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= PENGUMUMAN BARANG BAWAAN (DYNAMIC) ================= */}
        <section id="activities" className="py-12 lg:py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="space-y-2">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
                  Info Orang Tua & Siswa
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                  Pengumuman{" "}
                  <span className="text-amber-500">Barang Bawaan</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
                  Daftar perlengkapan kegiatan belajar siswa yang perlu
                  disiapkan Ayah & Bunda dari rumah sesuai arahan Ibu Guru.
                </p>
              </div>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all shrink-0"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Cek Checklist di Portal Orang Tua</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {db.barang_bawaan.length === 0 ? (
              <div className="rounded-3xl bg-brand-cream border border-amber-100 p-10 text-center text-slate-500">
                Belum ada pengumuman barang bawaan saat ini.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {db.barang_bawaan.map((b, idx) => {
                  const accentStyles = [
                    "from-amber-500 to-orange-500",
                    "from-rose-500 to-pink-500",
                    "from-sky-500 to-indigo-500",
                  ];
                  const accent = accentStyles[idx % accentStyles.length];
                  return (
                    <div
                      key={b.id_barang}
                      className="rounded-3xl bg-brand-cream border border-amber-100 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${accent} text-white flex items-center justify-center shadow-sm`}
                          >
                            <PackageCheck className="w-5 h-5" />
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-amber-200 text-amber-800 text-xs font-bold">
                            <Calendar className="w-3.5 h-3.5 text-amber-600" />
                            <span>
                              Dibawa: {formatTanggalIndonesia(b.tgl_bawa)}
                            </span>
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-xl font-bold text-slate-900">
                            {b.nama_barang}
                          </h3>
                          <p className="text-sm font-semibold text-amber-700 mt-1">
                            Kegiatan: {b.info_kegiatan}
                          </p>
                        </div>

                        {b.catatan && (
                          <p className="text-xs sm:text-sm text-slate-600 bg-white p-3.5 rounded-2xl border border-amber-100/80 leading-relaxed">
                            “{b.catatan}”
                          </p>
                        )}
                      </div>

                      <Link
                        href="/login"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:text-rose-600"
                      >
                        <span>Tandai sudah disiapkan di Portal Siswa</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ================= GURU KAMI (DYNAMIC) ================= */}
        <section
          id="teacher"
          className="py-12 lg:py-14 bg-gradient-to-b from-rose-50/50 to-brand-cream"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-9 space-y-2.5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
                Pendidik Berdedikasi
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                Kenali Ibu & Bapak <span className="text-rose-500">Guru Kami</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Tenaga pendidik TK Dharma Wanita Persatuan Medalem siap
                membimbing setiap anak dengan kesabaran, keteladanan, dan kasih
                sayang.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {db.guru.map((g, idx) => {
                const fallbackImg = `/images/teacher${(idx % 3) + 1}.png`;
                return (
                  <div
                    key={g.id_guru}
                    className="group rounded-3xl bg-white border border-rose-100/80 p-7 text-center shadow-card hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <div className="w-44 h-44 mx-auto rounded-2xl overflow-hidden mb-5">
                      <img
                        src={g.foto || fallbackImg}
                        alt={g.nama_guru}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {g.nama_guru}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      {g.jabatan || "Guru"}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= GALERI KEGIATAN ================= */}
        <section id="gallery" className="py-12 lg:py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-9 space-y-2.5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                Dokumentasi Sekolah
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                Galeri Momen <span className="text-emerald-600">Ceria</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Potret keseruan aktivitas bermain, berkarya, dan belajar bersama
                di lingkungan sekolah kami.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_ITEMS.map((item, index) => (
                <button
                  type="button"
                  key={item.src}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative h-64 rounded-3xl overflow-hidden shadow-card focus:outline-none text-left"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <span className="text-xs font-bold text-amber-300">
                      {item.category}
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm text-white flex items-center justify-center">
                        <ZoomIn className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ================= KONTAK & PPDB ================= */}
        <section
          id="contact"
          className="py-12 lg:py-14 bg-gradient-to-b from-brand-cream to-amber-50/70"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-9 space-y-2.5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
                Hubungi Kami & Info PPDB
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                Mari Bergabung dengan Keluarga{" "}
                <span className="text-amber-500">TK DWP Medalem</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Ingin bertanya seputar pendaftaran peserta didik baru (PPDB) atau
                jadwal kunjungan sekolah? Silakan hubungi kami.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Info Cards + Map */}
              <div className="lg:col-span-5 space-y-5">
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-5 rounded-2xl bg-white border border-amber-100 shadow-sm flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        Lokasi Sekolah
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        TK Dharma Wanita Persatuan Medalem, Medalem RT. 03 / RW.
                        01, Desa Medalem, Kec. Tulangan, Kab. Sidoarjo, Jawa
                        Timur 61273
                      </p>
                      <a
                        href="https://maps.app.goo.gl/gogYo9YXPkiP2wgV7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:underline mt-1.5"
                      >
                        <span>Buka di Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-amber-100 shadow-sm flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        Jam Belajar & Layanan
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Senin – Sabtu: 07.30 – 11.00 WIB
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-amber-100 shadow-sm flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-pink-100 text-rose-600 flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        Instagram Resmi Sekolah
                      </h3>
                      <a
                        href="https://www.instagram.com/tkdwpmedalem"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm text-rose-600 font-semibold hover:underline mt-0.5 inline-block"
                      >
                        @tkdwpmedalem
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl overflow-hidden border border-amber-100 shadow-card h-60 bg-slate-100">
                  <iframe
                    title="Peta Lokasi TK DWP Medalem"
                    src="https://www.google.com/maps?q=-7.4692508,112.6600095&z=17&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-amber-100 shadow-card">
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
                  Kirim Pesan / Pertanyaan
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Isi formulir di bawah ini dan tim sekolah kami akan segera
                  merespons pesan Ayah/Bunda.
                </p>

                {contactSent && (
                  <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>
                        Terima kasih! Pesan Ayah/Bunda telah tercatat. Kami akan
                        segera menghubungi kembali.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setContactSent(false)}
                      className="text-emerald-600 hover:text-emerald-800"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nama Orang Tua / Wali
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.nama}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, nama: e.target.value })
                        }
                        placeholder="Contoh: Ibu Rina"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nomor WhatsApp Aktif
                      </label>
                      <input
                        type="tel"
                        required
                        value={contactForm.telepon}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            telepon: e.target.value,
                          })
                        }
                        placeholder="Contoh: 081234567890"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Topik Pertanyaan
                    </label>
                    <select
                      value={contactForm.subjek}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, subjek: e.target.value })
                      }
                      className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option>Pendaftaran Siswa Baru (PPDB)</option>
                      <option>Jadwal Kunjungan Sekolah</option>
                      <option>Informasi Kurikulum & Biaya</option>
                      <option>Bantuan Akses Portal Siswa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Pesan
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={contactForm.pesan}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, pesan: e.target.value })
                      }
                      placeholder="Tuliskan usia ananda atau informasi yang ingin ditanyakan..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan Sekarang</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* ================= MODAL LIGHTBOX GALERI ================= */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="self-end mb-3 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-full rounded-3xl overflow-hidden bg-slate-900">
              <img
                src={GALLERY_ITEMS[lightboxIndex].src}
                alt={GALLERY_ITEMS[lightboxIndex].title}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-4 text-center text-white">
              <p className="text-xs text-amber-300 font-bold">
                {GALLERY_ITEMS[lightboxIndex].category}
              </p>
              <h4 className="font-display text-xl font-bold">
                {GALLERY_ITEMS[lightboxIndex].title}
              </h4>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
