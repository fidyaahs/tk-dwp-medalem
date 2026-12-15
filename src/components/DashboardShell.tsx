"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSchool } from "@/context/SchoolContext";
import {
  GraduationCap,
  Home,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export interface NavTabItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

interface DashboardShellProps {
  roleTitle: string;
  accentGradient: string;
  tabs: NavTabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  children: React.ReactNode;
}

export default function DashboardShell({
  roleTitle,
  accentGradient,
  tabs,
  activeTab,
  onTabChange,
  children,
}: DashboardShellProps) {
  const router = useRouter();
  const { session, logout } = useSchool();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    const currentRole = session?.role;
    logout();
    if (currentRole === "admin") {
      router.push("/admin/login");
    } else if (currentRole === "guru") {
      router.push("/guru/login");
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accentGradient} text-white flex items-center justify-center shadow-sm`}
          >
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900 leading-none">
              TK DWP Medalem
            </p>
            <p className="text-[11px] text-slate-500 font-normal">{roleTitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-xl bg-slate-100 text-slate-700"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Backdrop Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${accentGradient} text-white flex items-center justify-center shadow-md`}
              >
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-base font-semibold text-slate-900 leading-tight">
                  TK DWP Medalem
                </h1>
                <span className="text-xs font-medium text-amber-600">
                  {roleTitle}
                </span>
              </div>
            </Link>
          </div>

          {/* Active User Card */}
          {session && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <img
                src={session.avatar || "/images/user.png"}
                alt={session.name}
                className="w-11 h-11 rounded-xl object-cover bg-amber-100 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">
                  {session.name}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {session.subtitle}
                </p>
              </div>
            </div>
          )}

          {/* Nav Tabs */}
          <nav className="space-y-1.5">
            <p className="px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400 mb-2">
              Menu Utama
            </p>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    onTabChange(tab.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? `bg-gradient-to-r ${accentGradient} text-white shadow-md`
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </span>
                  {typeof tab.badge === "number" && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        isActive
                          ? "bg-white/25 text-white"
                          : "bg-slate-200/80 text-slate-700"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-5 border-t border-slate-100 space-y-2.5">
          <Link
            href="/"
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Lihat Beranda Sekolah</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar dari Portal</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
