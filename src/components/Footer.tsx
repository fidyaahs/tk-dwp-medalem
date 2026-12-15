import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  MapPin,
  Clock,
  Instagram,
  Heart,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 relative overflow-hidden">
      {/* Top decorative color bar */}
      <div className="h-2 w-full bg-gradient-to-r from-amber-400 via-rose-400 to-sky-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center text-white shadow-lg">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  TK DWP Medalem
                </h3>
                <p className="text-xs text-amber-300 font-medium">
                  TK Dharma Wanita Persatuan
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Membangun generasi usia dini yang ceria, mandiri, kreatif, dan
              berakhlak mulia melalui pendekatan belajar sambil bermain yang
              hangat dan menyenangkan.
            </p>
          </div>

          {/* Column 2: Navigasi Cepat */}
          <div>
            <h4 className="font-display text-base font-bold text-white mb-4">
              Menu Utama
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/#home", label: "Beranda" },
                { href: "/#about", label: "Tentang Sekolah" },
                { href: "/#education", label: "Program Pembelajaran" },
                { href: "/#activities", label: "Barang Bawaan" },
                { href: "/#teacher", label: "Tenaga Pendidik" },
                { href: "/#gallery", label: "Galeri Foto" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Portal Akademik */}
          <div>
            <h4 className="font-display text-base font-bold text-white mb-4">
              Portal Akademik Digital
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-rose-400" />
                  <span>Portal Orang Tua & Siswa</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/guru/login"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
                  <span>Dashboard Evaluasi Guru</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Panel Administrasi Sekolah</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Info Sekolah */}
          <div className="space-y-3.5">
            <h4 className="font-display text-base font-bold text-white mb-4">
              Informasi Sekolah
            </h4>
            <div className="flex items-start gap-3 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <a
                href="https://maps.app.goo.gl/gogYo9YXPkiP2wgV7"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors"
              >
                Medalem RT. 03 / RW. 01, Desa Medalem, Kec. Tulangan, Kab.
                Sidoarjo
              </a>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-400">
              <Clock className="w-4 h-4 text-rose-400 shrink-0 mt-1" />
              <span>Senin – Sabtu: 07.30 – 11.00 WIB</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-400">
              <Instagram className="w-4 h-4 text-pink-400 shrink-0 mt-1" />
              <a
                href="https://www.instagram.com/tkdwpmedalem"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors"
              >
                @tkdwpmedalem
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} TK Dharma Wanita Persatuan Medalem.
            Seluruh hak cipta dilindungi.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>untuk Pendidikan Anak Usia Dini</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
