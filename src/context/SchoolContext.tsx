"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  ActiveSession,
  BarangBawaan,
  Guru,
  InformasiKegiatan,
  NilaiEvaluasi,
  SchoolDatabase,
  Siswa,
  UserRole,
} from "@/types/school";
import { INITIAL_SCHOOL_DATA } from "@/lib/seed-data";

const STORAGE_DB_KEY = "tk_dwp_medalem_db_v1";
const STORAGE_SESSION_KEY = "tk_dwp_medalem_session_v1";

interface LoginResult {
  ok: boolean;
  error?: string;
  redirectTo?: string;
}

interface SchoolContextValue {
  db: SchoolDatabase;
  session: ActiveSession | null;
  isHydrated: boolean;
  isCloudMode: boolean;
  isLoadingCloud: boolean;
  login: (
    role: UserRole,
    identifier: string,
    password: string
  ) => Promise<LoginResult>;
  logout: () => void;
  // Guru CRUD
  addGuru: (payload: Omit<Guru, "id_guru">) => Promise<void>;
  updateGuru: (id_guru: number, payload: Partial<Guru>) => Promise<void>;
  deleteGuru: (id_guru: number) => Promise<void>;
  // Siswa CRUD
  addSiswa: (payload: Omit<Siswa, "id_siswa">) => Promise<void>;
  updateSiswa: (id_siswa: number, payload: Partial<Siswa>) => Promise<void>;
  deleteSiswa: (id_siswa: number) => Promise<void>;
  // Kegiatan CRUD
  addKegiatan: (
    payload: Omit<InformasiKegiatan, "id_kegiatan">
  ) => Promise<void>;
  updateKegiatan: (
    id_kegiatan: number,
    payload: Partial<InformasiKegiatan>
  ) => Promise<void>;
  deleteKegiatan: (id_kegiatan: number) => Promise<void>;
  // Barang Bawaan CRUD
  addBarang: (payload: Omit<BarangBawaan, "id_barang">) => Promise<void>;
  updateBarang: (
    id_barang: number,
    payload: Partial<BarangBawaan>
  ) => Promise<void>;
  deleteBarang: (id_barang: number) => Promise<void>;
  // Nilai CRUD
  addNilai: (payload: Omit<NilaiEvaluasi, "id_nilai">) => Promise<void>;
  updateNilai: (
    id_nilai: number,
    payload: Partial<NilaiEvaluasi>
  ) => Promise<void>;
  deleteNilai: (id_nilai: number) => Promise<void>;
  // Utility
  resetDemoData: () => void;
}

const SchoolContext = createContext<SchoolContextValue | undefined>(undefined);

async function apiRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      (json as { error?: string }).error ||
        "Gagal memproses permintaan ke server database."
    );
  }
  return json as T;
}

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<SchoolDatabase>(INITIAL_SCHOOL_DATA);
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCloudMode, setIsCloudMode] = useState(false);
  const [isLoadingCloud, setIsLoadingCloud] = useState(false);

  const loadLocalFallback = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      const savedDb = window.localStorage.getItem(STORAGE_DB_KEY);
      if (savedDb) {
        const parsed = JSON.parse(savedDb) as SchoolDatabase;
        if (parsed && Array.isArray(parsed.siswa) && Array.isArray(parsed.guru)) {
          setDb(parsed);
          return;
        }
      }
      window.localStorage.setItem(
        STORAGE_DB_KEY,
        JSON.stringify(INITIAL_SCHOOL_DATA)
      );
    } catch {
      // Fallback ke seed data awal
    }
  }, []);

  const persistLocal = useCallback(
    (nextDb: SchoolDatabase) => {
      setDb(nextDb);
      if (typeof window !== "undefined" && !isCloudMode) {
        try {
          window.localStorage.setItem(STORAGE_DB_KEY, JSON.stringify(nextDb));
        } catch {
          // Abaikan peringatan kuota LocalStorage
        }
      }
    },
    [isCloudMode]
  );

  const fetchFromDatabase = useCallback(async () => {
    setIsLoadingCloud(true);
    try {
      const res = await fetch("/api/school", { cache: "no-store" });
      const json = (await res.json()) as {
        configured?: boolean;
        data?: SchoolDatabase;
        error?: string;
      };

      if (res.ok && json.configured && json.data) {
        setIsCloudMode(true);
        setDb({
          admin: json.data.admin || INITIAL_SCHOOL_DATA.admin,
          guru: json.data.guru || [],
          siswa: json.data.siswa || [],
          informasi_kegiatan: json.data.informasi_kegiatan || [],
          barang_bawaan: json.data.barang_bawaan || [],
          nilai: json.data.nilai || [],
        });
        return true;
      }

      if (!json.configured) {
        setIsCloudMode(false);
        loadLocalFallback();
      }
      return false;
    } catch {
      setIsCloudMode(false);
      loadLocalFallback();
      return false;
    } finally {
      setIsLoadingCloud(false);
    }
  }, [loadLocalFallback]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const savedSession = window.localStorage.getItem(STORAGE_SESSION_KEY);
      if (savedSession) {
        setSession(JSON.parse(savedSession));
      }
    } catch {
      // Abaikan JSON sesi tidak valid
    }

    fetchFromDatabase().finally(() => setIsHydrated(true));
  }, [fetchFromDatabase]);

  const saveSession = (nextSession: ActiveSession | null) => {
    setSession(nextSession);
    if (typeof window !== "undefined") {
      if (nextSession) {
        window.localStorage.setItem(
          STORAGE_SESSION_KEY,
          JSON.stringify(nextSession)
        );
      } else {
        window.localStorage.removeItem(STORAGE_SESSION_KEY);
      }
    }
  };

  const login = async (
    role: UserRole,
    identifier: string,
    password: string
  ): Promise<LoginResult> => {
    const cleanId = identifier.trim();
    const cleanPass = password.trim();

    if (!cleanId || !cleanPass) {
      return { ok: false, error: "Mohon lengkapi identitas dan kata sandi." };
    }

    if (isCloudMode) {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role, identifier: cleanId, password: cleanPass }),
        });
        const json = (await res.json()) as {
          ok: boolean;
          error?: string;
          session?: ActiveSession;
          redirectTo?: string;
        };

        if (!res.ok || !json.ok || !json.session) {
          return {
            ok: false,
            error: json.error || "Identitas atau kata sandi tidak sesuai.",
          };
        }

        saveSession(json.session);
        return { ok: true, redirectTo: json.redirectTo };
      } catch {
        return {
          ok: false,
          error: "Gagal menghubungi server autentikasi database.",
        };
      }
    }

    // Fallback Mode Lokal (jika DATABASE_URL belum diisi)
    if (role === "admin") {
      const found = db.admin.find(
        (a) =>
          a.username.toLowerCase() === cleanId.toLowerCase() &&
          a.password === cleanPass
      );
      if (!found) {
        return {
          ok: false,
          error: "Username atau password Admin tidak sesuai.",
        };
      }
      saveSession({
        role: "admin",
        id: found.id_admin,
        identifier: found.username,
        name: found.nama_lengkap,
        subtitle: "Administrator Sekolah",
      });
      return { ok: true, redirectTo: "/admin" };
    }

    if (role === "guru") {
      const found = db.guru.find(
        (g) => g.nip === cleanId && g.password_guru === cleanPass
      );
      if (!found) {
        return {
          ok: false,
          error: "NIP atau password Guru tidak ditemukan.",
        };
      }
      saveSession({
        role: "guru",
        id: found.id_guru,
        identifier: found.nip,
        name: found.nama_guru,
        subtitle: found.jabatan || "Tenaga Pendidik",
        avatar: found.foto,
      });
      return { ok: true, redirectTo: "/guru" };
    }

    const foundSiswa = db.siswa.find(
      (s) => s.nisn === cleanId && s.password_siswa === cleanPass
    );
    if (!foundSiswa) {
      return {
        ok: false,
        error: "NISN atau password Siswa/Orang Tua tidak sesuai.",
      };
    }
    saveSession({
      role: "siswa",
      id: foundSiswa.id_siswa,
      identifier: foundSiswa.nisn,
      name: foundSiswa.nama_siswa,
      subtitle: `${foundSiswa.kelas} • Wali: ${foundSiswa.nama_ortu}`,
      avatar: foundSiswa.foto,
    });
    return { ok: true, redirectTo: "/siswa" };
  };

  const logout = () => {
    saveSession(null);
  };

  // ==================== GURU CRUD ====================
  const addGuru = async (payload: Omit<Guru, "id_guru">) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: Guru }>("/api/guru", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setDb((prev) => ({ ...prev, guru: [...prev.guru, data] }));
      return;
    }
    const nextId =
      db.guru.reduce((max, item) => Math.max(max, item.id_guru), 0) + 1;
    persistLocal({
      ...db,
      guru: [...db.guru, { ...payload, id_guru: nextId }],
    });
  };

  const updateGuru = async (id_guru: number, payload: Partial<Guru>) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: Guru }>(
        `/api/guru/${id_guru}`,
        {
          method: "PATCH",
          body: JSON.stringify(payload),
        }
      );
      setDb((prev) => ({
        ...prev,
        guru: prev.guru.map((g) => (g.id_guru === id_guru ? data : g)),
      }));
      return;
    }
    persistLocal({
      ...db,
      guru: db.guru.map((g) =>
        g.id_guru === id_guru ? { ...g, ...payload } : g
      ),
    });
  };

  const deleteGuru = async (id_guru: number) => {
    if (isCloudMode) {
      await apiRequest(`/api/guru/${id_guru}`, { method: "DELETE" });
      setDb((prev) => ({
        ...prev,
        guru: prev.guru.filter((g) => g.id_guru !== id_guru),
      }));
      return;
    }
    persistLocal({
      ...db,
      guru: db.guru.filter((g) => g.id_guru !== id_guru),
    });
  };

  // ==================== SISWA CRUD ====================
  const addSiswa = async (payload: Omit<Siswa, "id_siswa">) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: Siswa }>("/api/siswa", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setDb((prev) => ({ ...prev, siswa: [...prev.siswa, data] }));
      return;
    }
    const nextId =
      db.siswa.reduce((max, item) => Math.max(max, item.id_siswa), 0) + 1;
    persistLocal({
      ...db,
      siswa: [...db.siswa, { ...payload, id_siswa: nextId }],
    });
  };

  const updateSiswa = async (id_siswa: number, payload: Partial<Siswa>) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: Siswa }>(
        `/api/siswa/${id_siswa}`,
        {
          method: "PATCH",
          body: JSON.stringify(payload),
        }
      );
      setDb((prev) => ({
        ...prev,
        siswa: prev.siswa.map((s) => (s.id_siswa === id_siswa ? data : s)),
      }));
      return;
    }
    persistLocal({
      ...db,
      siswa: db.siswa.map((s) =>
        s.id_siswa === id_siswa ? { ...s, ...payload } : s
      ),
    });
  };

  const deleteSiswa = async (id_siswa: number) => {
    if (isCloudMode) {
      await apiRequest(`/api/siswa/${id_siswa}`, { method: "DELETE" });
      setDb((prev) => ({
        ...prev,
        siswa: prev.siswa.filter((s) => s.id_siswa !== id_siswa),
        nilai: prev.nilai.filter((n) => n.id_siswa !== id_siswa),
      }));
      return;
    }
    persistLocal({
      ...db,
      siswa: db.siswa.filter((s) => s.id_siswa !== id_siswa),
      nilai: db.nilai.filter((n) => n.id_siswa !== id_siswa),
    });
  };

  // ==================== KEGIATAN CRUD ====================
  const addKegiatan = async (
    payload: Omit<InformasiKegiatan, "id_kegiatan">
  ) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: InformasiKegiatan }>(
        "/api/kegiatan",
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );
      setDb((prev) => ({
        ...prev,
        informasi_kegiatan: [data, ...prev.informasi_kegiatan],
      }));
      return;
    }
    const nextId =
      db.informasi_kegiatan.reduce(
        (max, item) => Math.max(max, item.id_kegiatan),
        0
      ) + 1;
    persistLocal({
      ...db,
      informasi_kegiatan: [
        { ...payload, id_kegiatan: nextId },
        ...db.informasi_kegiatan,
      ],
    });
  };

  const updateKegiatan = async (
    id_kegiatan: number,
    payload: Partial<InformasiKegiatan>
  ) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: InformasiKegiatan }>(
        `/api/kegiatan/${id_kegiatan}`,
        {
          method: "PATCH",
          body: JSON.stringify(payload),
        }
      );
      setDb((prev) => ({
        ...prev,
        informasi_kegiatan: prev.informasi_kegiatan.map((k) =>
          k.id_kegiatan === id_kegiatan ? data : k
        ),
      }));
      return;
    }
    persistLocal({
      ...db,
      informasi_kegiatan: db.informasi_kegiatan.map((k) =>
        k.id_kegiatan === id_kegiatan ? { ...k, ...payload } : k
      ),
    });
  };

  const deleteKegiatan = async (id_kegiatan: number) => {
    if (isCloudMode) {
      await apiRequest(`/api/kegiatan/${id_kegiatan}`, { method: "DELETE" });
      setDb((prev) => ({
        ...prev,
        informasi_kegiatan: prev.informasi_kegiatan.filter(
          (k) => k.id_kegiatan !== id_kegiatan
        ),
      }));
      return;
    }
    persistLocal({
      ...db,
      informasi_kegiatan: db.informasi_kegiatan.filter(
        (k) => k.id_kegiatan !== id_kegiatan
      ),
    });
  };

  // ==================== BARANG BAWAAN CRUD ====================
  const addBarang = async (payload: Omit<BarangBawaan, "id_barang">) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: BarangBawaan }>("/api/barang", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setDb((prev) => ({
        ...prev,
        barang_bawaan: [...prev.barang_bawaan, data],
      }));
      return;
    }
    const nextId =
      db.barang_bawaan.reduce(
        (max, item) => Math.max(max, item.id_barang),
        0
      ) + 1;
    persistLocal({
      ...db,
      barang_bawaan: [...db.barang_bawaan, { ...payload, id_barang: nextId }],
    });
  };

  const updateBarang = async (
    id_barang: number,
    payload: Partial<BarangBawaan>
  ) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: BarangBawaan }>(
        `/api/barang/${id_barang}`,
        {
          method: "PATCH",
          body: JSON.stringify(payload),
        }
      );
      setDb((prev) => ({
        ...prev,
        barang_bawaan: prev.barang_bawaan.map((b) =>
          b.id_barang === id_barang ? data : b
        ),
      }));
      return;
    }
    persistLocal({
      ...db,
      barang_bawaan: db.barang_bawaan.map((b) =>
        b.id_barang === id_barang ? { ...b, ...payload } : b
      ),
    });
  };

  const deleteBarang = async (id_barang: number) => {
    if (isCloudMode) {
      await apiRequest(`/api/barang/${id_barang}`, { method: "DELETE" });
      setDb((prev) => ({
        ...prev,
        barang_bawaan: prev.barang_bawaan.filter(
          (b) => b.id_barang !== id_barang
        ),
      }));
      return;
    }
    persistLocal({
      ...db,
      barang_bawaan: db.barang_bawaan.filter((b) => b.id_barang !== id_barang),
    });
  };

  // ==================== NILAI CRUD ====================
  const addNilai = async (payload: Omit<NilaiEvaluasi, "id_nilai">) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: NilaiEvaluasi }>("/api/nilai", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setDb((prev) => ({
        ...prev,
        nilai: [data, ...prev.nilai],
      }));
      return;
    }
    const nextId =
      db.nilai.reduce((max, item) => Math.max(max, item.id_nilai), 0) + 1;
    persistLocal({
      ...db,
      nilai: [{ ...payload, id_nilai: nextId }, ...db.nilai],
    });
  };

  const updateNilai = async (
    id_nilai: number,
    payload: Partial<NilaiEvaluasi>
  ) => {
    if (isCloudMode) {
      const { data } = await apiRequest<{ data: NilaiEvaluasi }>(
        `/api/nilai/${id_nilai}`,
        {
          method: "PATCH",
          body: JSON.stringify(payload),
        }
      );
      setDb((prev) => ({
        ...prev,
        nilai: prev.nilai.map((n) => (n.id_nilai === id_nilai ? data : n)),
      }));
      return;
    }
    persistLocal({
      ...db,
      nilai: db.nilai.map((n) =>
        n.id_nilai === id_nilai ? { ...n, ...payload } : n
      ),
    });
  };

  const deleteNilai = async (id_nilai: number) => {
    if (isCloudMode) {
      await apiRequest(`/api/nilai/${id_nilai}`, { method: "DELETE" });
      setDb((prev) => ({
        ...prev,
        nilai: prev.nilai.filter((n) => n.id_nilai !== id_nilai),
      }));
      return;
    }
    persistLocal({
      ...db,
      nilai: db.nilai.filter((n) => n.id_nilai !== id_nilai),
    });
  };

  const resetDemoData = () => {
    persistLocal(INITIAL_SCHOOL_DATA);
  };

  return (
    <SchoolContext.Provider
      value={{
        db,
        session,
        isHydrated,
        isCloudMode,
        isLoadingCloud,
        login,
        logout,
        addGuru,
        updateGuru,
        deleteGuru,
        addSiswa,
        updateSiswa,
        deleteSiswa,
        addKegiatan,
        updateKegiatan,
        deleteKegiatan,
        addBarang,
        updateBarang,
        deleteBarang,
        addNilai,
        updateNilai,
        deleteNilai,
        resetDemoData,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const ctx = useContext(SchoolContext);
  if (!ctx) {
    throw new Error("useSchool harus digunakan di dalam SchoolProvider");
  }
  return ctx;
}
