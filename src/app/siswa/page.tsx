"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardShell, { NavTabItem } from "@/components/DashboardShell";
import { useSchool } from "@/context/SchoolContext";
import { formatTanggalIndonesia } from "@/lib/image-helper";
import { InformasiKegiatan } from "@/types/school";
import {
  LayoutDashboard,
  Award,
  PackageCheck,
  CalendarHeart,
  Ruler,
  Scale,
  Phone,
  MapPin,
  User,
  CheckSquare,
  Square,
  Star,
  X,
  Calendar,
} from "lucide-react";

function getPredikatPAUD(nilai: number) {
  if (nilai >= 90) {
    return {
      code: "BSB",
      label: "Berkembang Sangat Baik",
      color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    };
  }
  if (nilai >= 80) {
    return {
      code: "BSH",
      label: "Berkembang Sesuai Harapan",
      color: "bg-sky-100 text-sky-800 border-sky-200",
    };
  }
  if (nilai >= 70) {
    return {
      code: "MB",
      label: "Mulai Berkembang",
      color: "bg-amber-100 text-amber-800 border-amber-200",
    };
  }
  return {
    code: "BB",
    label: "Perlu Pendampingan",
    color: "bg-rose-100 text-rose-800 border-rose-200",
  };
}

export default function SiswaDashboardPage() {
  const router = useRouter();
  const { db, session, isHydrated } = useSchool();
  const [activeTab, setActiveTab] = useState("ringkasan");
  const [checkedBarang, setCheckedBarang] = useState<Record<number, boolean>>(
    {}
  );
  const [selectedKegiatan, setSelectedKegiatan] =
    useState<InformasiKegiatan | null>(null);

  useEffect(() => {
    if (isHydrated && (!session || session.role !== "siswa")) {
      router.replace("/login");
    }
  }, [isHydrated, session, router]);

  useEffect(() => {
    if (typeof window !== "undefined" && session) {
      try {
        const saved = window.localStorage.getItem(
          `tk_checked_barang_${session.id}`
        );
        if (saved) setCheckedBarang(JSON.parse(saved));
      } catch {
        // Ignore
      }
    }
  }, [session]);

  const siswa = useMemo(() => {
    if (!session) return null;
    return (
      db.siswa.find(
        (s) => s.id_siswa === session.id || s.nisn === session.identifier
      ) || null
    );
  }, [db.siswa, session]);

  const raporSiswa = useMemo(() => {
    if (!siswa) return [];
    return db.nilai.filter((n) => n.id_siswa === siswa.id_siswa);
  }, [db.nilai, siswa]);

  const rataRataNilai = useMemo(() => {
    if (raporSiswa.length === 0) return 0;
    const total = raporSiswa.reduce((acc, cur) => acc + Number(cur.nilai), 0);
    return Math.round(total / raporSiswa.length);
  }, [raporSiswa]);

  const rekapKategori = useMemo(() => {
    const map = new Map<string, { sum: number; count: number }>();
    raporSiswa.forEach((r) => {
      const cur = map.get(r.kategori) || { sum: 0, count: 0 };
      map.set(r.kategori, { sum: cur.sum + Number(r.nilai), count: cur.count + 1 });
    });
    return Array.from(map.entries()).map(([kategori, val]) => ({
      kategori,
      avg: Math.round(val.sum / val.count),
    }));
  }, [raporSiswa]);

  const toggleBarangCheck = (id_barang: number) => {
    if (!session) return;
    const next = { ...checkedBarang, [id_barang]: !checkedBarang[id_barang] };
    setCheckedBarang(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        `tk_checked_barang_${session.id}`,
        JSON.stringify(next)
      );
    }
  };

  if (!isHydrated || !session || !siswa) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream text-slate-500 font-semibold">
        Memuat Portal Orang Tua & Siswa...
      </div>
    );
  }

  const tabs: NavTabItem[] = [
    { id: "ringkasan", label: "Profil & Ringkasan", icon: LayoutDashboard },
    {
      id: "rapor",
      label: "Rapor Mingguan",
      icon: Award,
      badge: raporSiswa.length,
    },
    {
      id: "barang",
      label: "Barang Bawaan",
      icon: PackageCheck,
      badge: db.barang_bawaan.length,
    },
    {
      id: "kegiatan",
      label: "Kegiatan Sekolah",
      icon: CalendarHeart,
      badge: db.informasi_kegiatan.length,
    },
  ];

  const predikatUtama = getPredikatPAUD(rataRataNilai || 88);

  return (
    <DashboardShell
      roleTitle="Portal Orang Tua & Siswa"
      accentGradient="from-amber-500 to-orange-500"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* ================= TAB 1: RINGKASAN & PROFIL ================= */}
      {activeTab === "ringkasan" && (
        <div className="space-y-6">
          {/* Welcome Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-xs font-medium">
                Selamat Datang, Ayah & Bunda
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                Halo, Wali dari Ananda {siswa.nama_siswa}
              </h2>
              <p className="text-sm text-white/90 max-w-xl">
                Pantau tumbuh kembang, evaluasi mingguan dari ibu guru, serta
                perlengkapan yang perlu dibawa ananda ke TK Dharma Wanita
                Persatuan Medalem.
              </p>
            </div>
            <img
              src={siswa.foto || "/images/user.png"}
              alt={siswa.nama_siswa}
              className="w-24 h-24 rounded-3xl object-cover bg-white/90 p-1.5 shadow-md shrink-0"
            />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Rata-Rata Evaluasi
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-slate-900">
                  {rataRataNilai || "-"}
                </span>
                {rataRataNilai > 0 && (
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${predikatUtama.color}`}
                  >
                    {predikatUtama.code} • {predikatUtama.label}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Dari {raporSiswa.length} catatan evaluasi mingguan
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Tumbuh Kembang Fisik
              </p>
              <div className="mt-2 flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <Ruler className="w-5 h-5 text-sky-500" />
                  <div>
                    <p className="text-xl font-semibold text-slate-900">
                      {siswa.tinggi_badan} cm
                    </p>
                    <p className="text-[11px] text-slate-500">Tinggi Badan</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Scale className="w-5 h-5 text-rose-500" />
                  <div>
                    <p className="text-xl font-semibold text-slate-900">
                      {siswa.berat_badan} kg
                    </p>
                    <p className="text-[11px] text-slate-500">Berat Badan</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Barang Bawaan Aktif
              </p>
              <p className="text-3xl font-semibold text-amber-600 mt-2">
                {db.barang_bawaan.length} Agenda
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("barang")}
                className="text-xs font-medium text-amber-600 hover:underline mt-1"
              >
                Lihat daftar perlengkapan →
              </button>
            </div>
          </div>

          {/* Detail Biodata + Barang Bawaan Terdekat */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Biodata Card */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-lg font-semibold text-slate-900">
                Biodata Lengkap Peserta Didik
              </h3>
              <div className="divide-y divide-slate-100 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">Nama Lengkap</span>
                  <span className="font-medium text-slate-900">
                    {siswa.nama_siswa}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">NISN</span>
                  <span className="font-medium text-slate-900">{siswa.nisn}</span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">Kelompok Kelas</span>
                  <span className="font-medium text-amber-700">
                    {siswa.kelas || "TK B - Pelangi"}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">Jenis Kelamin</span>
                  <span className="font-normal text-slate-800">
                    {siswa.jenis_kelamin === "L" ? "Laki-laki" : "Perempuan"}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-slate-400" /> Nama Orang Tua
                  </span>
                  <span className="font-normal text-slate-800">
                    {siswa.nama_ortu}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-slate-400" /> Kontak Wali
                  </span>
                  <span className="font-normal text-slate-800">
                    {siswa.notelp_ortu}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" /> Alamat
                  </span>
                  <span className="font-normal text-slate-800 text-right">
                    {siswa.alamat_siswa}
                  </span>
                </div>
              </div>
            </div>

            {/* Rapor Terbaru Preview */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Catatan Guru Terbaru
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab("rapor")}
                    className="text-xs font-medium text-amber-600 hover:underline"
                  >
                    Lihat Semua
                  </button>
                </div>

                {raporSiswa.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Belum ada catatan rapor mingguan untuk ananda.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {raporSiswa.slice(0, 3).map((item) => {
                      const pred = getPredikatPAUD(item.nilai);
                      return (
                        <div
                          key={item.id_nilai}
                          className="p-4 rounded-2xl bg-slate-50 border border-slate-100"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-medium text-sm text-slate-900">
                              {item.kategori}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${pred.color}`}
                            >
                              Nilai: {item.nilai} ({pred.code})
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {item.deskripsi}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-1.5">
                            {formatTanggalIndonesia(item.tgl_input)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: RAPOR MINGGUAN ================= */}
      {activeTab === "rapor" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">
              Rapor Evaluasi Mingguan — {siswa.nama_siswa}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Perkembangan capaian belajar dan catatan apresiasi dari Ibu Guru
              setiap minggu.
            </p>
          </div>

          {/* Visual Chart per Kategori */}
          {rekapKategori.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Grafik Capaian per Aspek Perkembangan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rekapKategori.map((rk) => (
                  <div key={rk.kategori} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-700">{rk.kategori}</span>
                      <span className="text-amber-600">{rk.avg} / 100</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-500"
                        style={{ width: `${Math.min(100, rk.avg)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Daftar Evaluasi */}
          {raporSiswa.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <p className="font-medium text-slate-700">
                Belum ada data rapor mingguan.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Evaluasi yang diinput oleh Guru akan otomatis muncul di halaman
                ini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {raporSiswa.map((item) => {
                const pred = getPredikatPAUD(item.nilai);
                return (
                  <div
                    key={item.id_nilai}
                    className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-normal text-slate-400">
                            {formatTanggalIndonesia(item.tgl_input)}
                          </span>
                          <h4 className="text-lg font-semibold text-slate-900">
                            {item.kategori}
                          </h4>
                        </div>
                        <div className="text-right">
                          <span className="inline-flex items-center gap-1 text-xl font-semibold text-amber-600">
                            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                            {item.nilai}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${pred.color}`}
                      >
                        {pred.code} — {pred.label}
                      </span>

                      <p className="text-sm text-slate-600 leading-relaxed bg-amber-50/50 p-4 rounded-2xl border border-amber-100">
                        “{item.deskripsi}”
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: BARANG BAWAAN ================= */}
      {activeTab === "barang" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">
              Daftar Barang Bawaan Siswa
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Centang perlengkapan yang sudah Ayah/Bunda siapkan di tas ananda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {db.barang_bawaan.map((b) => {
              const checked = Boolean(checkedBarang[b.id_barang]);
              return (
                <div
                  key={b.id_barang}
                  onClick={() => toggleBarangCheck(b.id_barang)}
                  className={`cursor-pointer rounded-3xl p-6 border transition-all flex items-start gap-4 ${
                    checked
                      ? "bg-emerald-50/70 border-emerald-200"
                      : "bg-white border-slate-200 hover:border-amber-300 shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    className={`mt-0.5 ${
                      checked ? "text-emerald-600" : "text-slate-400"
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-6 h-6" />
                    ) : (
                      <Square className="w-6 h-6" />
                    )}
                  </button>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3
                        className={`text-base font-semibold ${
                          checked
                            ? "line-through text-slate-500"
                            : "text-slate-900"
                        }`}
                      >
                        {b.nama_barang}
                      </h3>
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-medium">
                        {formatTanggalIndonesia(b.tgl_bawa)}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-600">
                      Untuk Kegiatan: {b.info_kegiatan}
                    </p>
                    {b.catatan && (
                      <p className="text-xs text-slate-500 italic">
                        Catatan Guru: {b.catatan}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= TAB 4: INFORMASI KEGIATAN ================= */}
      {activeTab === "kegiatan" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">
              Informasi & Dokumentasi Kegiatan Sekolah
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Klik pada kartu kegiatan untuk melihat foto dokumentasi dan cerita
              lengkapnya.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {db.informasi_kegiatan.map((k) => (
              <article
                key={k.id_kegiatan}
                onClick={() => setSelectedKegiatan(k)}
                className="cursor-pointer group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-48 bg-slate-100 overflow-hidden relative">
                  <img
                    src={k.dokumentasi || "/uploads/dokumentasi/kegiatan-1.jpeg"}
                    alt={k.nama_kegiatan}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-slate-800 text-xs font-medium shadow-sm">
                    {k.kategori_kegiatan || "Kegiatan Sekolah"}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <p className="text-xs font-medium text-amber-600 mb-1">
                      {formatTanggalIndonesia(k.tgl_kegiatan)}
                    </p>
                    <h3 className="text-base font-semibold text-slate-900 group-hover:text-amber-600">
                      {k.nama_kegiatan}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                      {k.deskripsi}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-rose-500">
                    Lihat Dokumentasi Penuh →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Modal Detail Kegiatan */}
      {selectedKegiatan && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedKegiatan(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-64 bg-slate-100 relative">
              <img
                src={selectedKegiatan.dokumentasi || "/uploads/dokumentasi/kegiatan-1.jpeg"}
                alt={selectedKegiatan.nama_kegiatan}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedKegiatan(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-slate-800 flex items-center justify-center shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-600">
                <Calendar className="w-4 h-4" />
                <span>
                  {formatTanggalIndonesia(selectedKegiatan.tgl_kegiatan)}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                {selectedKegiatan.nama_kegiatan}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedKegiatan.deskripsi}
              </p>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
