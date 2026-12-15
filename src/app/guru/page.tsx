"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardShell, { NavTabItem } from "@/components/DashboardShell";
import { useSchool } from "@/context/SchoolContext";
import {
  KATEGORI_KEGIATAN_OPTIONS,
  KATEGORI_NILAI_OPTIONS,
} from "@/lib/seed-data";
import {
  formatTanggalIndonesia,
  processAndUploadImage,
} from "@/lib/image-helper";
import {
  BarangBawaan,
  InformasiKegiatan,
  NilaiEvaluasi,
} from "@/types/school";
import {
  UserCheck,
  GraduationCap,
  Package,
  CalendarPlus,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  CheckCircle2,
  Search,
} from "lucide-react";

export default function GuruDashboardPage() {
  const router = useRouter();
  const {
    db,
    session,
    isHydrated,
    addNilai,
    updateNilai,
    deleteNilai,
    addBarang,
    updateBarang,
    deleteBarang,
    addKegiatan,
    updateKegiatan,
    deleteKegiatan,
  } = useSchool();

  const [activeTab, setActiveTab] = useState("profil");
  const [toast, setToast] = useState<string | null>(null);

  // Filter Nilai
  const [filterSiswaId, setFilterSiswaId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal Nilai
  const [nilaiModalOpen, setNilaiModalOpen] = useState(false);
  const [editingNilai, setEditingNilai] = useState<NilaiEvaluasi | null>(null);
  const [nilaiForm, setNilaiForm] = useState({
    id_siswa: 0,
    nilai: 90,
    kategori: KATEGORI_NILAI_OPTIONS[0],
    deskripsi: "",
    tgl_input: new Date().toISOString().slice(0, 10),
  });

  // Modal Barang Bawaan
  const [barangModalOpen, setBarangModalOpen] = useState(false);
  const [editingBarang, setEditingBarang] = useState<BarangBawaan | null>(null);
  const [barangForm, setBarangForm] = useState({
    nama_barang: "",
    info_kegiatan: "",
    catatan: "",
    tgl_bawa: new Date().toISOString().slice(0, 10),
  });

  // Modal Kegiatan
  const [kegiatanModalOpen, setKegiatanModalOpen] = useState(false);
  const [editingKegiatan, setEditingKegiatan] =
    useState<InformasiKegiatan | null>(null);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [kegiatanForm, setKegiatanForm] = useState({
    nama_kegiatan: "",
    kategori_kegiatan: KATEGORI_KEGIATAN_OPTIONS[0],
    deskripsi: "",
    dokumentasi: "/uploads/dokumentasi/kegiatan-1.jpeg",
    tgl_kegiatan: new Date().toISOString().slice(0, 10),
  });

  useEffect(() => {
    if (isHydrated && (!session || session.role !== "guru")) {
      router.replace("/guru/login");
    }
  }, [isHydrated, session, router]);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const guru = useMemo(() => {
    if (!session) return null;
    return (
      db.guru.find(
        (g) => g.id_guru === session.id || g.nip === session.identifier
      ) || db.guru[0]
    );
  }, [db.guru, session]);

  const siswaMap = useMemo(() => {
    const map = new Map<number, string>();
    db.siswa.forEach((s) => map.set(s.id_siswa, s.nama_siswa));
    return map;
  }, [db.siswa]);

  const filteredNilai = useMemo(() => {
    return db.nilai.filter((n) => {
      const matchSiswa =
        filterSiswaId === "all" || n.id_siswa === Number(filterSiswaId);
      const namaSiswa = (siswaMap.get(n.id_siswa) || "").toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchText =
        !q ||
        namaSiswa.includes(q) ||
        n.kategori.toLowerCase().includes(q) ||
        n.deskripsi.toLowerCase().includes(q);
      return matchSiswa && matchText;
    });
  }, [db.nilai, filterSiswaId, searchQuery, siswaMap]);

  if (!isHydrated || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream text-slate-500 font-semibold">
        Memuat Dashboard Guru...
      </div>
    );
  }

  // ==================== HANDLERS NILAI ====================
  const openAddNilai = () => {
    setEditingNilai(null);
    setNilaiForm({
      id_siswa: db.siswa[0]?.id_siswa || 1,
      nilai: 90,
      kategori: KATEGORI_NILAI_OPTIONS[0],
      deskripsi: "",
      tgl_input: new Date().toISOString().slice(0, 10),
    });
    setNilaiModalOpen(true);
  };

  const openEditNilai = (item: NilaiEvaluasi) => {
    setEditingNilai(item);
    setNilaiForm({
      id_siswa: item.id_siswa,
      nilai: item.nilai,
      kategori: item.kategori,
      deskripsi: item.deskripsi,
      tgl_input: item.tgl_input,
    });
    setNilaiModalOpen(true);
  };

  const handleSaveNilai = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNilai) {
      await updateNilai(editingNilai.id_nilai, {
        ...nilaiForm,
        id_siswa: Number(nilaiForm.id_siswa),
        nilai: Number(nilaiForm.nilai),
      });
      showNotice("Evaluasi nilai siswa berhasil diperbarui.");
    } else {
      await addNilai({
        ...nilaiForm,
        id_siswa: Number(nilaiForm.id_siswa),
        nilai: Number(nilaiForm.nilai),
      });
      showNotice("Evaluasi mingguan baru berhasil disimpan.");
    }
    setNilaiModalOpen(false);
  };

  // ==================== HANDLERS BARANG ====================
  const openAddBarang = () => {
    setEditingBarang(null);
    setBarangForm({
      nama_barang: "",
      info_kegiatan: "",
      catatan: "",
      tgl_bawa: new Date().toISOString().slice(0, 10),
    });
    setBarangModalOpen(true);
  };

  const openEditBarang = (item: BarangBawaan) => {
    setEditingBarang(item);
    setBarangForm({
      nama_barang: item.nama_barang,
      info_kegiatan: item.info_kegiatan,
      catatan: item.catatan || "",
      tgl_bawa: item.tgl_bawa,
    });
    setBarangModalOpen(true);
  };

  const handleSaveBarang = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBarang) {
      await updateBarang(editingBarang.id_barang, barangForm);
      showNotice("Pengumuman barang bawaan berhasil diperbarui.");
    } else {
      await addBarang(barangForm);
      showNotice("Pengumuman barang bawaan baru berhasil ditambahkan.");
    }
    setBarangModalOpen(false);
  };

  // ==================== HANDLERS KEGIATAN ====================
  const openAddKegiatan = () => {
    setEditingKegiatan(null);
    setKegiatanForm({
      nama_kegiatan: "",
      kategori_kegiatan: KATEGORI_KEGIATAN_OPTIONS[0],
      deskripsi: "",
      dokumentasi: "/uploads/dokumentasi/kegiatan-1.jpeg",
      tgl_kegiatan: new Date().toISOString().slice(0, 10),
    });
    setKegiatanModalOpen(true);
  };

  const openEditKegiatan = (item: InformasiKegiatan) => {
    setEditingKegiatan(item);
    setKegiatanForm({
      nama_kegiatan: item.nama_kegiatan,
      kategori_kegiatan:
        item.kategori_kegiatan || KATEGORI_KEGIATAN_OPTIONS[0],
      deskripsi: item.deskripsi,
      dokumentasi: item.dokumentasi || "/uploads/dokumentasi/kegiatan-1.jpeg",
      tgl_kegiatan: item.tgl_kegiatan,
    });
    setKegiatanModalOpen(true);
  };

  const handleKegiatanFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const url = await processAndUploadImage(file, "kegiatan");
      setKegiatanForm((prev) => ({ ...prev, dokumentasi: url }));
    } catch {
      showNotice("Gagal memproses gambar, coba pilih gambar lain.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSaveKegiatan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingKegiatan) {
      await updateKegiatan(editingKegiatan.id_kegiatan, kegiatanForm);
      showNotice("Informasi kegiatan berhasil diperbarui.");
    } else {
      await addKegiatan(kegiatanForm);
      showNotice("Kegiatan baru beserta foto dokumentasi berhasil diunggah.");
    }
    setKegiatanModalOpen(false);
  };

  const tabs: NavTabItem[] = [
    { id: "profil", label: "Profil & Ringkasan", icon: UserCheck },
    {
      id: "nilai",
      label: "Evaluasi Mingguan",
      icon: GraduationCap,
      badge: db.nilai.length,
    },
    {
      id: "barang",
      label: "Barang Bawaan",
      icon: Package,
      badge: db.barang_bawaan.length,
    },
    {
      id: "kegiatan",
      label: "Informasi Kegiatan",
      icon: CalendarPlus,
      badge: db.informasi_kegiatan.length,
    },
  ];

  return (
    <DashboardShell
      roleTitle="Dashboard Tenaga Pendidik"
      accentGradient="from-rose-500 to-pink-500"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* Toast Feedback */}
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

      {/* ================= TAB 1: PROFIL & RINGKASAN GURU ================= */}
      {activeTab === "profil" && guru && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-medium">
                {guru.jabatan || "Guru TK DWP Medalem"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold mt-2">
                Selamat Bertugas, {guru.nama_guru}
              </h2>
              <p className="text-sm text-white/90 mt-1">
                NIP: {guru.nip} • Kelola rapor mingguan anak, jadwal barang
                bawaan, dan kegiatan sekolah dengan mudah.
              </p>
            </div>
            <img
              src={guru.foto || "/images/teacher1.png"}
              alt={guru.nama_guru}
              className="w-24 h-24 rounded-3xl object-contain bg-white/90 p-2 shadow-md shrink-0"
            />
          </div>

          {/* Stats + Quick Actions */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Total Siswa
              </p>
              <p className="text-3xl font-semibold text-slate-900 mt-1">
                {db.siswa.length}
              </p>
              <p className="text-xs text-slate-500 mt-1">Peserta didik aktif</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Catatan Rapor
              </p>
              <p className="text-3xl font-semibold text-rose-600 mt-1">
                {db.nilai.length}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("nilai");
                  openAddNilai();
                }}
                className="text-xs font-medium text-rose-600 hover:underline mt-1"
              >
                + Input Nilai Baru
              </button>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Barang Bawaan
              </p>
              <p className="text-3xl font-semibold text-amber-600 mt-1">
                {db.barang_bawaan.length}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("barang");
                  openAddBarang();
                }}
                className="text-xs font-medium text-amber-600 hover:underline mt-1"
              >
                + Tambah Barang
              </button>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase">
                Kegiatan Sekolah
              </p>
              <p className="text-3xl font-semibold text-sky-600 mt-1">
                {db.informasi_kegiatan.length}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("kegiatan");
                  openAddKegiatan();
                }}
                className="text-xs font-medium text-sky-600 hover:underline mt-1"
              >
                + Unggah Kegiatan
              </button>
            </div>
          </div>

          {/* Data Profil Guru */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Informasi Biodata Pendidik
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-slate-50">
                <p className="text-xs text-slate-400 font-medium">Nama Lengkap</p>
                <p className="font-medium text-slate-900 mt-0.5">
                  {guru.nama_guru}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50">
                <p className="text-xs text-slate-400 font-medium">
                  Nomor Induk Pegawai (NIP)
                </p>
                <p className="font-medium text-slate-900 mt-0.5">{guru.nip}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50">
                <p className="text-xs text-slate-400 font-medium">
                  Jabatan / Tugas
                </p>
                <p className="font-medium text-slate-900 mt-0.5">
                  {guru.jabatan || "Guru Kelas"}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50">
                <p className="text-xs text-slate-400 font-medium">Alamat</p>
                <p className="font-medium text-slate-900 mt-0.5">
                  {guru.alamat_guru} (
                  {guru.jns_kel_guru === "L" ? "Laki-laki" : "Perempuan"})
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: EVALUASI MINGGUAN (NILAI) ================= */}
      {activeTab === "nilai" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Nilai Evaluasi Mingguan Siswa
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Catat capaian perkembangan mingguan siswa untuk dilihat orang
                tua di portal.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddNilai}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-medium shadow-md hover:shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>Input Nilai Baru</span>
            </button>
          </div>

          {/* Filter & Search */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama siswa, kategori, atau deskripsi..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>
            <select
              value={filterSiswaId}
              onChange={(e) => setFilterSiswaId(e.target.value)}
              className="pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-400"
            >
              <option value="all">Semua Siswa ({db.siswa.length})</option>
              {db.siswa.map((s) => (
                <option key={s.id_siswa} value={s.id_siswa}>
                  {s.nama_siswa} ({s.kelas})
                </option>
              ))}
            </select>
          </div>

          {/* Table */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-medium">
                  <tr>
                    <th className="px-5 py-4 font-medium">Siswa</th>
                    <th className="px-5 py-4 font-medium">Aspek Kategori</th>
                    <th className="px-5 py-4 font-medium">Nilai</th>
                    <th className="px-5 py-4 font-medium">Catatan Perkembangan</th>
                    <th className="px-5 py-4 font-medium">Tanggal</th>
                    <th className="px-5 py-4 text-right font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredNilai.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-10 text-center text-slate-500"
                      >
                        Belum ada data evaluasi nilai yang cocok.
                      </td>
                    </tr>
                  ) : (
                    filteredNilai.map((item) => (
                      <tr key={item.id_nilai} className="hover:bg-slate-50/80">
                        <td className="px-5 py-4 font-medium text-slate-900">
                          {siswaMap.get(item.id_siswa) ||
                            `Siswa #${item.id_siswa}`}
                        </td>
                        <td className="px-5 py-4">
                          <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-medium">
                            {item.kategori}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-base font-semibold text-amber-600">
                          {item.nilai}
                        </td>
                        <td className="px-5 py-4 text-slate-600 max-w-xs">
                          <p className="line-clamp-2">{item.deskripsi}</p>
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                          {formatTanggalIndonesia(item.tgl_input)}
                        </td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditNilai(item)}
                              className="p-2 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                              title="Edit Nilai"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                if (
                                  window.confirm(
                                    "Hapus catatan evaluasi nilai ini?"
                                  )
                                ) {
                                  await deleteNilai(item.id_nilai);
                                  showNotice("Data nilai berhasil dihapus.");
                                }
                              }}
                              className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                              title="Hapus Nilai"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: BARANG BAWAAN ================= */}
      {activeTab === "barang" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Kelola Barang Bawaan Siswa
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Informasikan perlengkapan kegiatan yang perlu disiapkan orang
                tua murid.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddBarang}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-medium shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Barang Bawaan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {db.barang_bawaan.map((b) => (
              <div
                key={b.id_barang}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-medium">
                      Dibawa: {formatTanggalIndonesia(b.tgl_bawa)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditBarang(b)}
                        className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-amber-100 hover:text-amber-800"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (
                            window.confirm("Hapus jadwal barang bawaan ini?")
                          ) {
                            await deleteBarang(b.id_barang);
                            showNotice("Barang bawaan berhasil dihapus.");
                          }
                        }}
                        className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900">
                    {b.nama_barang}
                  </h3>
                  <p className="text-xs font-medium text-slate-600">
                    Kegiatan: {b.info_kegiatan}
                  </p>
                  {b.catatan && (
                    <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl">
                      Catatan: {b.catatan}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 4: INFORMASI KEGIATAN ================= */}
      {activeTab === "kegiatan" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Kelola Informasi & Foto Kegiatan
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Kegiatan yang diunggah otomatis tampil di Beranda Publik &
                Portal Orang Tua.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddKegiatan}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-medium shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Unggah Kegiatan Baru</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {db.informasi_kegiatan.map((k) => (
              <div
                key={k.id_kegiatan}
                className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 bg-slate-100 relative">
                    <img
                      src={k.dokumentasi || "/uploads/dokumentasi/kegiatan-1.jpeg"}
                      alt={k.nama_kegiatan}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-xs font-medium text-slate-800">
                      {k.kategori_kegiatan || "Kegiatan Sekolah"}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="text-xs font-medium text-amber-600">
                      {formatTanggalIndonesia(k.tgl_kegiatan)}
                    </p>
                    <h3 className="text-base font-semibold text-slate-900">
                      {k.nama_kegiatan}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {k.deskripsi}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => openEditKegiatan(k)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-700 text-xs font-medium"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (window.confirm("Hapus informasi kegiatan ini?")) {
                        await deleteKegiatan(k.id_kegiatan);
                        showNotice("Kegiatan berhasil dihapus.");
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

      {/* ================= MODAL FORM NILAI ================= */}
      {nilaiModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                {editingNilai
                  ? "Edit Evaluasi Mingguan"
                  : "Input Evaluasi Mingguan"}
              </h3>
              <button
                type="button"
                onClick={() => setNilaiModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNilai} className="space-y-4">
              <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Pilih Siswa
                  </label>
                <select
                  required
                  value={nilaiForm.id_siswa}
                  onChange={(e) =>
                    setNilaiForm({
                      ...nilaiForm,
                      id_siswa: Number(e.target.value),
                    })
                  }
                  className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {db.siswa.map((s) => (
                    <option key={s.id_siswa} value={s.id_siswa}>
                      {s.nama_siswa} — NISN {s.nisn} ({s.kelas})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Aspek Perkembangan
                  </label>
                  <select
                    value={nilaiForm.kategori}
                    onChange={(e) =>
                      setNilaiForm({ ...nilaiForm, kategori: e.target.value })
                    }
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {KATEGORI_NILAI_OPTIONS.map((kat) => (
                      <option key={kat} value={kat}>
                        {kat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Nilai Capaian (0 – 100)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={nilaiForm.nilai}
                    onChange={(e) =>
                      setNilaiForm({
                        ...nilaiForm,
                        nilai: Number(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tanggal Evaluasi
                </label>
                <input
                  type="date"
                  required
                  value={nilaiForm.tgl_input}
                  onChange={(e) =>
                    setNilaiForm({ ...nilaiForm, tgl_input: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Catatan Perkembangan & Pesan Semangat Guru
                </label>
                <textarea
                  rows={3}
                  required
                  value={nilaiForm.deskripsi}
                  onChange={(e) =>
                    setNilaiForm({ ...nilaiForm, deskripsi: e.target.value })
                  }
                  placeholder="Contoh: Ananda sangat antusias mengenal huruf dan berani bercerita di depan kelas..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNilaiModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-medium shadow-md"
                >
                  Simpan Evaluasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL FORM BARANG BAWAAN ================= */}
      {barangModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                {editingBarang
                  ? "Edit Barang Bawaan"
                  : "Tambah Barang Bawaan Siswa"}
              </h3>
              <button
                type="button"
                onClick={() => setBarangModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBarang} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nama Barang yang Dibawa
                </label>
                <input
                  type="text"
                  required
                  value={barangForm.nama_barang}
                  onChange={(e) =>
                    setBarangForm({
                      ...barangForm,
                      nama_barang: e.target.value,
                    })
                  }
                  placeholder="Contoh: Sapu Lidi Kecil & Botol Minum"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Untuk Kegiatan
                </label>
                <input
                  type="text"
                  required
                  value={barangForm.info_kegiatan}
                  onChange={(e) =>
                    setBarangForm({
                      ...barangForm,
                      info_kegiatan: e.target.value,
                    })
                  }
                  placeholder="Contoh: Jumat Bersih Taman Sekolah"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tanggal Dibawa
                </label>
                <input
                  type="date"
                  required
                  value={barangForm.tgl_bawa}
                  onChange={(e) =>
                    setBarangForm({ ...barangForm, tgl_bawa: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Catatan Tambahan untuk Orang Tua (Opsional)
                </label>
                <input
                  type="text"
                  value={barangForm.catatan}
                  onChange={(e) =>
                    setBarangForm({ ...barangForm, catatan: e.target.value })
                  }
                  placeholder="Contoh: Beri label nama anak agar tidak tertukar"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setBarangModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-medium shadow-md"
                >
                  Simpan Pengumuman
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL FORM KEGIATAN ================= */}
      {kegiatanModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                {editingKegiatan
                  ? "Edit Informasi Kegiatan"
                  : "Unggah Kegiatan Sekolah Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setKegiatanModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveKegiatan} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Judul Kegiatan
                </label>
                <input
                  type="text"
                  required
                  value={kegiatanForm.nama_kegiatan}
                  onChange={(e) =>
                    setKegiatanForm({
                      ...kegiatanForm,
                      nama_kegiatan: e.target.value,
                    })
                  }
                  placeholder="Contoh: Pekan Melukis & Kreasi Warna"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Kategori
                  </label>
                  <select
                    value={kegiatanForm.kategori_kegiatan}
                    onChange={(e) =>
                      setKegiatanForm({
                        ...kegiatanForm,
                        kategori_kegiatan: e.target.value,
                      })
                    }
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {KATEGORI_KEGIATAN_OPTIONS.map((kat) => (
                      <option key={kat} value={kat}>
                        {kat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Tanggal Pelaksanaan
                  </label>
                  <input
                    type="date"
                    required
                    value={kegiatanForm.tgl_kegiatan}
                    onChange={(e) =>
                      setKegiatanForm({
                        ...kegiatanForm,
                        tgl_kegiatan: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Deskripsi Kegiatan
                </label>
                <textarea
                  rows={3}
                  required
                  value={kegiatanForm.deskripsi}
                  onChange={(e) =>
                    setKegiatanForm({
                      ...kegiatanForm,
                      deskripsi: e.target.value,
                    })
                  }
                  placeholder="Ceritakan keseruan dan manfaat kegiatan ini bagi anak-anak..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Foto Dokumentasi
                </label>
                <div className="flex items-center gap-4">
                  <img
                    src={kegiatanForm.dokumentasi || "/uploads/dokumentasi/kegiatan-1.jpeg"}
                    alt="Preview"
                    className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shrink-0"
                  />
                  <label className="flex-1 cursor-pointer flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-slate-300 hover:border-sky-400 bg-slate-50 text-xs text-slate-600">
                    <Upload className="w-5 h-5 text-sky-500 mb-1" />
                    <span className="font-medium">
                      {uploadingImg
                        ? "Memproses foto..."
                        : "Klik untuk unggah foto dari perangkat"}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      JPG / PNG (Otomatis dikompres ringan)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleKegiatanFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setKegiatanModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={uploadingImg}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-medium shadow-md disabled:opacity-50"
                >
                  Simpan Kegiatan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
