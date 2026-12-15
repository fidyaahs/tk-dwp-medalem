"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardShell, { NavTabItem } from "@/components/DashboardShell";
import { useSchool } from "@/context/SchoolContext";
import { KELAS_OPTIONS } from "@/lib/seed-data";
import {
  formatTanggalIndonesia,
  processAndUploadImage,
} from "@/lib/image-helper";
import { Guru, Siswa } from "@/types/school";
import {
  Activity,
  Users,
  UserCheck,
  Settings,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  CheckCircle2,
  Search,
  RotateCcw,
  Cloud,
  Database,
} from "lucide-react";

export default function AdminDashboardPage() {
  const router = useRouter();
  const {
    db,
    session,
    isHydrated,
    isCloudMode,
    addGuru,
    updateGuru,
    deleteGuru,
    addSiswa,
    updateSiswa,
    deleteSiswa,
    resetDemoData,
  } = useSchool();

  const [activeTab, setActiveTab] = useState("monitor");
  const [toast, setToast] = useState<string | null>(null);
  const [searchGuru, setSearchGuru] = useState("");
  const [searchSiswa, setSearchSiswa] = useState("");
  const [filterKelas, setFilterKelas] = useState("all");

  // Modal Guru
  const [guruModalOpen, setGuruModalOpen] = useState(false);
  const [editingGuru, setEditingGuru] = useState<Guru | null>(null);
  const [uploadingGuruImg, setUploadingGuruImg] = useState(false);
  const [guruForm, setGuruForm] = useState({
    nip: "",
    nama_guru: "",
    jabatan: "Wali Kelas TK A - Bintang",
    alamat_guru: "",
    jns_kel_guru: "P" as "L" | "P",
    password_guru: "",
    foto: "/images/teacher1.png",
  });

  // Modal Siswa
  const [siswaModalOpen, setSiswaModalOpen] = useState(false);
  const [editingSiswa, setEditingSiswa] = useState<Siswa | null>(null);
  const [uploadingSiswaImg, setUploadingSiswaImg] = useState(false);
  const [siswaForm, setSiswaForm] = useState({
    nisn: "",
    nama_siswa: "",
    kelas: KELAS_OPTIONS[0],
    alamat_siswa: "",
    jenis_kelamin: "L" as "L" | "P",
    password_siswa: "",
    tinggi_badan: 108,
    berat_badan: 18,
    nama_ortu: "",
    notelp_ortu: "",
    foto: null as string | null,
  });

  useEffect(() => {
    if (isHydrated && (!session || session.role !== "admin")) {
      router.replace("/admin/login");
    }
  }, [isHydrated, session, router]);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const filteredGuru = useMemo(() => {
    const q = searchGuru.toLowerCase().trim();
    if (!q) return db.guru;
    return db.guru.filter(
      (g) =>
        g.nama_guru.toLowerCase().includes(q) ||
        g.nip.toLowerCase().includes(q) ||
        (g.jabatan || "").toLowerCase().includes(q)
    );
  }, [db.guru, searchGuru]);

  const filteredSiswa = useMemo(() => {
    const q = searchSiswa.toLowerCase().trim();
    return db.siswa.filter((s) => {
      const matchKelas = filterKelas === "all" || s.kelas === filterKelas;
      const matchText =
        !q ||
        s.nama_siswa.toLowerCase().includes(q) ||
        s.nisn.toLowerCase().includes(q) ||
        s.nama_ortu.toLowerCase().includes(q);
      return matchKelas && matchText;
    });
  }, [db.siswa, searchSiswa, filterKelas]);

  if (!isHydrated || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream text-slate-500 font-semibold">
        Memuat Panel Administrasi Sekolah...
      </div>
    );
  }

  // ==================== HANDLERS GURU ====================
  const openAddGuru = () => {
    setEditingGuru(null);
    setGuruForm({
      nip: "",
      nama_guru: "",
      jabatan: "Guru Kelas",
      alamat_guru: "Desa Medalem",
      jns_kel_guru: "P",
      password_guru: "guru123",
      foto: "/images/teacher1.png",
    });
    setGuruModalOpen(true);
  };

  const openEditGuru = (g: Guru) => {
    setEditingGuru(g);
    setGuruForm({
      nip: g.nip,
      nama_guru: g.nama_guru,
      jabatan: g.jabatan || "Guru Kelas",
      alamat_guru: g.alamat_guru,
      jns_kel_guru: g.jns_kel_guru,
      password_guru: g.password_guru,
      foto: g.foto || "/images/teacher1.png",
    });
    setGuruModalOpen(true);
  };

  const handleGuruFotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingGuruImg(true);
    try {
      const url = await processAndUploadImage(file, "guru");
      setGuruForm((prev) => ({ ...prev, foto: url }));
    } finally {
      setUploadingGuruImg(false);
    }
  };

  const handleSaveGuru = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingGuru) {
        await updateGuru(editingGuru.id_guru, guruForm);
        showNotice("Data guru berhasil diperbarui.");
      } else {
        await addGuru(guruForm);
        showNotice("Data guru baru berhasil ditambahkan.");
      }
      setGuruModalOpen(false);
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : "Gagal menyimpan data guru."
      );
    }
  };

  // ==================== HANDLERS SISWA ====================
  const openAddSiswa = () => {
    setEditingSiswa(null);
    setSiswaForm({
      nisn: "",
      nama_siswa: "",
      kelas: KELAS_OPTIONS[0],
      alamat_siswa: "Desa Medalem",
      jenis_kelamin: "L",
      password_siswa: "siswa123",
      tinggi_badan: 108,
      berat_badan: 18,
      nama_ortu: "",
      notelp_ortu: "",
      foto: null,
    });
    setSiswaModalOpen(true);
  };

  const openEditSiswa = (s: Siswa) => {
    setEditingSiswa(s);
    setSiswaForm({
      nisn: s.nisn,
      nama_siswa: s.nama_siswa,
      kelas: s.kelas || KELAS_OPTIONS[0],
      alamat_siswa: s.alamat_siswa,
      jenis_kelamin: s.jenis_kelamin,
      password_siswa: s.password_siswa,
      tinggi_badan: s.tinggi_badan,
      berat_badan: s.berat_badan,
      nama_ortu: s.nama_ortu,
      notelp_ortu: s.notelp_ortu,
      foto: s.foto,
    });
    setSiswaModalOpen(true);
  };

  const handleSiswaFotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingSiswaImg(true);
    try {
      const url = await processAndUploadImage(file, "siswa");
      setSiswaForm((prev) => ({ ...prev, foto: url }));
    } finally {
      setUploadingSiswaImg(false);
    }
  };

  const handleSaveSiswa = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...siswaForm,
        tinggi_badan: Number(siswaForm.tinggi_badan),
        berat_badan: Number(siswaForm.berat_badan),
      };
      if (editingSiswa) {
        await updateSiswa(editingSiswa.id_siswa, payload);
        showNotice("Data siswa berhasil diperbarui.");
      } else {
        await addSiswa(payload);
        showNotice("Peserta didik baru berhasil ditambahkan.");
      }
      setSiswaModalOpen(false);
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : "Gagal menyimpan data siswa."
      );
    }
  };

  const tabs: NavTabItem[] = [
    { id: "monitor", label: "Monitor Sekolah", icon: Activity },
    {
      id: "siswa",
      label: "Data Siswa",
      icon: Users,
      badge: db.siswa.length,
    },
    {
      id: "guru",
      label: "Data Guru",
      icon: UserCheck,
      badge: db.guru.length,
    },
    { id: "pengaturan", label: "Status Database", icon: Settings },
  ];

  return (
    <DashboardShell
      roleTitle="Panel Administrasi Sekolah"
      accentGradient="from-sky-500 to-indigo-500"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {toast && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center justify-between shadow-sm">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            {toast}
          </span>
          <button type="button" onClick={() => setToast(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ================= TAB 1: MONITOR SEKOLAH ================= */}
      {activeTab === "monitor" && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-medium">
                Panel Tata Usaha & Kepala Sekolah
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold mt-2">
                Monitor Akademik TK DWP Medalem
              </h2>
              <p className="text-sm text-white/90 mt-1">
                Pantau seluruh data peserta didik, tenaga pendidik, kegiatan,
                serta pengumuman barang bawaan dalam satu layar.
              </p>
            </div>
          </div>

          {/* 4 Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Peserta Didik
              </p>
              <p className="text-3xl font-semibold text-sky-600 mt-1">
                {db.siswa.length}
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("siswa")}
                className="text-xs font-medium text-sky-600 hover:underline mt-1"
              >
                Kelola Data Siswa →
              </button>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Tenaga Pendidik
              </p>
              <p className="text-3xl font-semibold text-indigo-600 mt-1">
                {db.guru.length}
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("guru")}
                className="text-xs font-medium text-indigo-600 hover:underline mt-1"
              >
                Kelola Data Guru →
              </button>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Kegiatan Diunggah
              </p>
              <p className="text-3xl font-semibold text-emerald-600 mt-1">
                {db.informasi_kegiatan.length}
              </p>
              <p className="text-xs text-slate-500 mt-1">Dokumentasi aktif</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Barang Bawaan
              </p>
              <p className="text-3xl font-semibold text-amber-600 mt-1">
                {db.barang_bawaan.length}
              </p>
              <p className="text-xs text-slate-500 mt-1">Pengumuman aktif</p>
            </div>
          </div>

          {/* Monitor Kegiatan & Barang Bawaan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monitor Kegiatan */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-lg font-semibold text-slate-900">
                Kegiatan yang Diunggah Guru
              </h3>
              <div className="space-y-3">
                {db.informasi_kegiatan.map((k) => (
                  <div
                    key={k.id_kegiatan}
                    className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100"
                  >
                    <img
                      src={k.dokumentasi || "/uploads/dokumentasi/kegiatan-1.jpeg"}
                      alt={k.nama_kegiatan}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm text-slate-900 truncate">
                        {k.nama_kegiatan}
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {k.deskripsi}
                      </p>
                      <p className="text-[11px] font-medium text-amber-600 mt-0.5">
                        {formatTanggalIndonesia(k.tgl_kegiatan)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monitor Barang Bawaan */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-lg font-semibold text-slate-900">
                Barang Bawaan yang Dijadwalkan
              </h3>
              <div className="space-y-3">
                {db.barang_bawaan.map((b) => (
                  <div
                    key={b.id_barang}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="font-medium text-sm text-slate-900">
                        {b.nama_barang}
                      </p>
                      <p className="text-xs text-slate-500">
                        Kegiatan: {b.info_kegiatan}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-medium whitespace-nowrap">
                      {formatTanggalIndonesia(b.tgl_bawa)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: MANAJEMEN DATA SISWA ================= */}
      {activeTab === "siswa" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Data Induk Peserta Didik
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Tambah, perbarui, atau kelola akun siswa & orang tua murid.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddSiswa}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-medium shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Siswa Baru</span>
            </button>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchSiswa}
                onChange={(e) => setSearchSiswa(e.target.value)}
                placeholder="Cari NISN, nama siswa, atau nama orang tua..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
            <select
              value={filterKelas}
              onChange={(e) => setFilterKelas(e.target.value)}
              className="pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm bg-white font-medium"
            >
              <option value="all">Semua Kelas</option>
              {KELAS_OPTIONS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-medium">
                  <tr>
                    <th className="px-5 py-4 font-medium">Siswa</th>
                    <th className="px-5 py-4 font-medium">NISN / Kelas</th>
                    <th className="px-5 py-4 font-medium">Fisik (TB/BB)</th>
                    <th className="px-5 py-4 font-medium">Orang Tua & Kontak</th>
                    <th className="px-5 py-4 font-medium">Alamat</th>
                    <th className="px-5 py-4 text-right font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSiswa.map((s) => (
                    <tr key={s.id_siswa} className="hover:bg-slate-50/80">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={s.foto || "/images/user.png"}
                            alt={s.nama_siswa}
                            className="w-10 h-10 rounded-xl object-cover bg-amber-100"
                          />
                          <div>
                            <p className="font-medium text-slate-900">
                              {s.nama_siswa}
                            </p>
                            <p className="text-xs text-slate-500">
                              {s.jenis_kelamin === "L"
                                ? "Laki-laki"
                                : "Perempuan"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">{s.nisn}</p>
                        <span className="inline-block px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-medium">
                          {s.kelas || "TK B"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-700 font-normal">
                        {s.tinggi_badan} cm / {s.berat_badan} kg
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800 text-xs">
                          {s.nama_ortu}
                        </p>
                        <p className="text-xs text-slate-500">
                          {s.notelp_ortu}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-600 max-w-[180px] truncate">
                        {s.alamat_siswa}
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditSiswa(s)}
                            className="p-2 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              if (
                                window.confirm(
                                  `Hapus data siswa ${s.nama_siswa}?`
                                )
                              ) {
                                await deleteSiswa(s.id_siswa);
                                showNotice("Data siswa berhasil dihapus.");
                              }
                            }}
                            className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: MANAJEMEN DATA GURU ================= */}
      {activeTab === "guru" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Data Tenaga Pendidik (Guru)
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Data guru otomatis terhubung dengan halaman depan website
                sekolah.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddGuru}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-medium shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Guru Baru</span>
            </button>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchGuru}
                onChange={(e) => setSearchGuru(e.target.value)}
                placeholder="Cari nama guru, NIP, atau jabatan..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuru.map((g) => (
              <div
                key={g.id_guru}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={g.foto || "/images/teacher1.png"}
                    alt={g.nama_guru}
                    className="w-16 h-16 rounded-2xl object-contain bg-amber-50 p-1 border border-amber-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-medium mb-1">
                      {g.jabatan || "Guru Kelas"}
                    </span>
                    <h3 className="text-base font-semibold text-slate-900 truncate">
                      {g.nama_guru}
                    </h3>
                    <p className="text-xs text-slate-500">NIP: {g.nip}</p>
                    <p className="text-xs text-slate-500 mt-1 truncate">
                      {g.alamat_guru}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEditGuru(g)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-700 text-xs font-medium"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (window.confirm(`Hapus data guru ${g.nama_guru}?`)) {
                        await deleteGuru(g.id_guru);
                        showNotice("Data guru berhasil dihapus.");
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 4: STATUS DATABASE & CLOUD ================= */}
      {activeTab === "pengaturan" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">
              Status Penyimpanan & Integrasi Neon Vercel
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Aplikasi menggunakan backend Next.js API Routes + Neon Serverless
              PostgreSQL (dengan fallback penyimpanan lokal otomatis).
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  isCloudMode
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-amber-100 text-amber-600"
                }`}
              >
                {isCloudMode ? (
                  <Cloud className="w-6 h-6" />
                ) : (
                  <Database className="w-6 h-6" />
                )}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {isCloudMode
                    ? "Terhubung ke Neon Serverless PostgreSQL"
                    : "Berjalan dalam Mode Penyimpanan Lokal (Siap Deploy Vercel)"}
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {isCloudMode
                    ? "Seluruh perubahan data guru, siswa, kegiatan, barang bawaan, dan nilai rapor tersimpan secara real-time di database Neon PostgreSQL melalui Next.js API Routes."
                    : "Saat ini data disimpan di browser (LocalStorage). Untuk menyambungkan ke database Neon PostgreSQL di Vercel, tambahkan DATABASE_URL pada Environment Variables Vercel lalu jalankan npm run db:setup (atau db/schema.sql)."}
                </p>
              </div>
            </div>

            {!isCloudMode && (
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Ingin mengembalikan contoh data awal TK Dharma Wanita
                  Persatuan Medalem?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Reset seluruh data lokal ke data contoh awal?"
                      )
                    ) {
                      resetDemoData();
                      showNotice("Data berhasil dikembalikan ke setelan awal.");
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Data Contoh Awal</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= MODAL FORM GURU ================= */}
      {guruModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                {editingGuru ? "Edit Data Guru" : "Tambah Guru Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setGuruModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGuru} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    NIP
                  </label>
                  <input
                    type="text"
                    required
                    value={guruForm.nip}
                    onChange={(e) =>
                      setGuruForm({ ...guruForm, nip: e.target.value })
                    }
                    placeholder="Contoh: 19900214"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Password Login Guru
                  </label>
                  <input
                    type="text"
                    required
                    value={guruForm.password_guru}
                    onChange={(e) =>
                      setGuruForm({
                        ...guruForm,
                        password_guru: e.target.value,
                      })
                    }
                    placeholder="Kata sandi portal guru"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nama Lengkap & Gelar
                </label>
                <input
                  type="text"
                  required
                  value={guruForm.nama_guru}
                  onChange={(e) =>
                    setGuruForm({ ...guruForm, nama_guru: e.target.value })
                  }
                  placeholder="Contoh: Ibu Kartika Sari, S.Pd.AUD"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Jabatan
                  </label>
                  <input
                    type="text"
                    required
                    value={guruForm.jabatan}
                    onChange={(e) =>
                      setGuruForm({ ...guruForm, jabatan: e.target.value })
                    }
                    placeholder="Contoh: Wali Kelas TK A"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={guruForm.jns_kel_guru}
                    onChange={(e) =>
                      setGuruForm({
                        ...guruForm,
                        jns_kel_guru: e.target.value as "L" | "P",
                      })
                    }
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="P">Perempuan</option>
                    <option value="L">Laki-laki</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Alamat Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={guruForm.alamat_guru}
                  onChange={(e) =>
                    setGuruForm({ ...guruForm, alamat_guru: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Foto Profil Guru
                </label>
                <div className="flex items-center gap-4">
                  <img
                    src={guruForm.foto || "/images/teacher1.png"}
                    alt="Preview Guru"
                    className="w-16 h-16 rounded-2xl object-contain bg-amber-50 border border-slate-200"
                  />
                  <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 border-dashed border-slate-300 hover:border-sky-400 bg-slate-50 text-xs font-medium text-slate-600">
                    <Upload className="w-4 h-4 text-sky-500" />
                    <span>
                      {uploadingGuruImg
                        ? "Mengunggah..."
                        : "Pilih Foto Baru (Opsional)"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleGuruFotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setGuruModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-medium shadow-md"
                >
                  Simpan Data Guru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL FORM SISWA ================= */}
      {siswaModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                {editingSiswa
                  ? "Edit Data Peserta Didik"
                  : "Tambah Peserta Didik Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setSiswaModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSiswa} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    NISN
                  </label>
                  <input
                    type="text"
                    required
                    value={siswaForm.nisn}
                    onChange={(e) =>
                      setSiswaForm({ ...siswaForm, nisn: e.target.value })
                    }
                    placeholder="Contoh: 202601"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Password Portal Orang Tua
                  </label>
                  <input
                    type="text"
                    required
                    value={siswaForm.password_siswa}
                    onChange={(e) =>
                      setSiswaForm({
                        ...siswaForm,
                        password_siswa: e.target.value,
                      })
                    }
                    placeholder="Contoh: siswa123"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Nama Lengkap Anak
                  </label>
                  <input
                    type="text"
                    required
                    value={siswaForm.nama_siswa}
                    onChange={(e) =>
                      setSiswaForm({ ...siswaForm, nama_siswa: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Kelompok Kelas
                  </label>
                  <select
                    value={siswaForm.kelas}
                    onChange={(e) =>
                      setSiswaForm({ ...siswaForm, kelas: e.target.value })
                    }
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {KELAS_OPTIONS.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={siswaForm.jenis_kelamin}
                    onChange={(e) =>
                      setSiswaForm({
                        ...siswaForm,
                        jenis_kelamin: e.target.value as "L" | "P",
                      })
                    }
                    className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Tinggi (cm)
                  </label>
                  <input
                    type="number"
                    required
                    value={siswaForm.tinggi_badan}
                    onChange={(e) =>
                      setSiswaForm({
                        ...siswaForm,
                        tinggi_badan: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Berat (kg)
                  </label>
                  <input
                    type="number"
                    required
                    value={siswaForm.berat_badan}
                    onChange={(e) =>
                      setSiswaForm({
                        ...siswaForm,
                        berat_badan: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Nama Orang Tua / Wali
                  </label>
                  <input
                    type="text"
                    required
                    value={siswaForm.nama_ortu}
                    onChange={(e) =>
                      setSiswaForm({ ...siswaForm, nama_ortu: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    No. WhatsApp Orang Tua
                  </label>
                  <input
                    type="text"
                    required
                    value={siswaForm.notelp_ortu}
                    onChange={(e) =>
                      setSiswaForm({
                        ...siswaForm,
                        notelp_ortu: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Alamat Tempat Tinggal
                </label>
                <input
                  type="text"
                  required
                  value={siswaForm.alamat_siswa}
                  onChange={(e) =>
                    setSiswaForm({ ...siswaForm, alamat_siswa: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Foto Siswa (Opsional)
                </label>
                <div className="flex items-center gap-4">
                  <img
                    src={siswaForm.foto || "/images/user.png"}
                    alt="Preview Siswa"
                    className="w-14 h-14 rounded-2xl object-cover bg-amber-50 border border-slate-200"
                  />
                  <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 p-3 rounded-2xl border-2 border-dashed border-slate-300 hover:border-sky-400 bg-slate-50 text-xs font-medium text-slate-600">
                    <Upload className="w-4 h-4 text-sky-500" />
                    <span>
                      {uploadingSiswaImg
                        ? "Mengunggah..."
                        : "Unggah Foto Anak"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleSiswaFotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSiswaModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-medium shadow-md"
                >
                  Simpan Data Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
