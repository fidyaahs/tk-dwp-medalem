"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Menu,
  X,
  LogIn,
  LayoutDashboard,
  LogOut,
  GraduationCap,
} from "lucide-react";
import { useSchool } from "@/context/SchoolContext";

const NAV_LINKS = [
  { href: "/#home", label: "Beranda" },
  { href: "/#about", label: "Tentang Kami" },
  { href: "/#education", label: "Program Belajar" },
  { href: "/#activities", label: "Barang Bawaan" },
  { href: "/#teacher", label: "Guru Kami" },
  { href: "/#gallery", label: "Galeri" },
  { href: "/#contact", label: "Kontak" },
];

export default function Navbar() {
  const { session, logout } = useSchool();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dashboardHref =
    session?.role === "admin"
      ? "/admin"
      : session?.role === "guru"
      ? "/guru"
      : "/siswa";

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-amber-100/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-500 flex items-center justify-center text-white shadow-md shadow-amber-200 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              TK DWP <span className="text-amber-500">Medalem</span>
            </span>
            <span className="block text-xs font-medium text-slate-500">
              Dharma Wanita Persatuan
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-amber-600 hover:bg-amber-50/80 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Action */}
        <div className="hidden md:flex items-center gap-2.5">
          {session ? (
            <>
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold shadow-md shadow-amber-200/70 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>
                  Dashboard{" "}
                  {session.role === "admin"
                    ? "Admin"
                    : session.role === "guru"
                    ? "Guru"
                    : "Siswa"}
                </span>
              </Link>
              <button
                onClick={logout}
                title="Keluar Akun"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white text-sm font-bold shadow-md shadow-amber-200/70 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <LogIn className="w-4 h-4" />
              <span>Masuk Portal</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-amber-100 px-4 pt-2 pb-5 space-y-2 shadow-xl">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {session ? (
              <div className="flex items-center gap-2">
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Buka Dashboard ({session.name})</span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="px-4 py-3 rounded-xl bg-rose-50 text-rose-600 text-sm font-bold"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white text-sm font-bold shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>Masuk Portal Orang Tua & Siswa</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
