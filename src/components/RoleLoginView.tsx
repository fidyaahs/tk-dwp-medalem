"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSchool } from "@/context/SchoolContext";
import { UserRole } from "@/types/school";
import {
  GraduationCap,
  ArrowLeft,
  LogIn,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";

const ROLE_CONFIG: Record<
  UserRole,
  {
    label: string;
    bannerTitle: string;
    bannerSubtitle: string;
    idLabel: string;
    placeholder: string;
    desc: string;
    accent: string;
    helpText: string;
  }
> = {
  siswa: {
    label: "Orang Tua / Siswa",
    bannerTitle: "Portal Orang Tua & Siswa TK DWP Medalem",
    bannerSubtitle:
      "Pantau perkembangan belajar, rapor evaluasi mingguan, jadwal barang bawaan, dan dokumentasi kegiatan sekolah ananda.",
    idLabel: "NISN Siswa",
    placeholder: "Masukkan NISN",
    desc: "Silakan masuk menggunakan NISN dan kata sandi yang telah diberikan oleh pihak sekolah.",
    accent: "from-amber-500 to-orange-500",
    helpText:
      "Mengalami kendala masuk akun? Silakan hubungi wali kelas atau pihak sekolah TK Dharma Wanita Persatuan Medalem.",
  },
  guru: {
    label: "Guru",
    bannerTitle: "Portal Tenaga Pendidik TK DWP Medalem",
    bannerSubtitle:
      "Kelola nilai evaluasi mingguan siswa, pengumuman barang bawaan, serta unggah dokumentasi kegiatan kelas.",
    idLabel: "NIP Guru",
    placeholder: "Masukkan NIP",
    desc: "Silakan masuk menggunakan NIP dan kata sandi akun pendidik Anda.",
    accent: "from-rose-500 to-pink-500",
    helpText:
      "Halaman khusus tenaga pendidik TK Dharma Wanita Persatuan Medalem.",
  },
  admin: {
    label: "Admin",
    bannerTitle: "Panel Administrasi Sekolah TK DWP Medalem",
    bannerSubtitle:
      "Kelola data induk peserta didik, tenaga pendidik, serta monitor seluruh kegiatan dan informasi sekolah.",
    idLabel: "Username Admin",
    placeholder: "Masukkan Username Admin",
    desc: "Akses khusus Administrator & Tata Usaha TK Dharma Wanita Persatuan Medalem.",
    accent: "from-sky-500 to-indigo-500",
    helpText:
      "Halaman khusus Administrator TK Dharma Wanita Persatuan Medalem.",
  },
};

export default function RoleLoginView({ role }: { role: UserRole }) {
  const router = useRouter();
  const { login, session, isHydrated } = useSchool();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [inputsReady, setInputsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isHydrated && session) {
      const target =
        session.role === "admin"
          ? "/admin"
          : session.role === "guru"
          ? "/guru"
          : "/siswa";
      router.replace(target);
    }
  }, [isHydrated, session, router]);

  const activeConfig = ROLE_CONFIG[role];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await login(role, identifier, password);
      if (!res.ok) {
        setError(res.error || "Gagal masuk. Periksa kembali data akun Anda.");
      } else if (res.redirectTo) {
        router.push(res.redirectTo);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-playful-grid flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-amber-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Halaman Utama</span>
        </Link>

        <div className="bg-white rounded-[2rem] shadow-soft border border-amber-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Banner */}
          <div
            className={`lg:col-span-5 bg-gradient-to-br ${activeConfig.accent} p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden`}
          >
            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="font-display text-xl font-bold leading-tight">
                    TK DWP Medalem
                  </h1>
                  <p className="text-xs text-white/85">
                    Desa Medalem, Tulangan, Sidoarjo
                  </p>
                </div>
              </div>

              <h2 className="font-display text-3xl font-bold leading-snug pt-2">
                {activeConfig.bannerTitle}
              </h2>
              <p className="text-sm text-white/90 leading-relaxed">
                {activeConfig.bannerSubtitle}
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/20 text-xs text-white/85">
              {activeConfig.helpText}
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-slate-900">
                Masuk sebagai {activeConfig.label}
              </h3>
              <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                {activeConfig.desc}
              </p>
            </div>

            {error && (
              <div className="mb-5 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form
              key={role}
              onSubmit={handleSubmit}
              autoComplete="off"
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor={`tkdwp-${role}-id`}
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {activeConfig.idLabel}
                </label>
                <input
                  id={`tkdwp-${role}-id`}
                  name={`tkdwp-${role}-id`}
                  type="text"
                  required
                  readOnly={!inputsReady}
                  onFocus={() => setInputsReady(true)}
                  onPointerDown={() => setInputsReady(true)}
                  autoComplete="off"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={activeConfig.placeholder}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label
                  htmlFor={`tkdwp-${role}-pass`}
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Kata Sandi (Password)
                </label>
                <div className="relative">
                  <input
                    id={`tkdwp-${role}-pass`}
                    name={`tkdwp-${role}-pass`}
                    type={showPass ? "text" : "password"}
                    required
                    readOnly={!inputsReady}
                    onFocus={() => setInputsReady(true)}
                    onPointerDown={() => setInputsReady(true)}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan Password"
                    className="w-full px-4 py-3.5 pr-11 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r ${activeConfig.accent} text-white font-medium text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60`}
              >
                <LogIn className="w-4 h-4" />
                <span>
                  {submitting ? "Memverifikasi Akun..." : "Masuk ke Dashboard"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
