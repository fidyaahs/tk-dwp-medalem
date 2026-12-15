import { neon } from "@neondatabase/serverless";
import {
  AdminUser,
  BarangBawaan,
  Guru,
  InformasiKegiatan,
  NilaiEvaluasi,
  Siswa,
} from "@/types/school";

const rawConnectionString = (
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  ""
).trim();

export const isDatabaseConfigured = Boolean(
  rawConnectionString &&
    (rawConnectionString.startsWith("postgres://") ||
      rawConnectionString.startsWith("postgresql://")) &&
    !rawConnectionString.includes("ep-xxxx") &&
    !rawConnectionString.includes("user:password")
);

export const isNeonConnection = Boolean(
  isDatabaseConfigured &&
    (rawConnectionString.includes(".neon.tech") ||
      rawConnectionString.includes(".neon.build"))
);

/**
 * Menjalankan query PostgreSQL terparameterisasi ($1, $2, dst) ke Neon Serverless
 * melalui HTTPS (@neondatabase/serverless) — bebas cold-start TCP dan 100% kompatibel
 * dengan Next.js Turbopack di Windows maupun Vercel Serverless / Edge.
 */
export async function dbQuery<T = Record<string, unknown>>(
  queryText: string,
  params: unknown[] = []
): Promise<T[]> {
  if (!isDatabaseConfigured) {
    throw new Error(
      "DATABASE_URL belum dikonfigurasi. Tambahkan DATABASE_URL pada .env.local atau Environment Variables Vercel."
    );
  }

  const sql = neon(rawConnectionString);
  const rows = await sql.query(queryText, params);
  return rows as unknown as T[];
}

export function normalizeDateString(val: unknown): string {
  if (!val) return new Date().toISOString().slice(0, 10);
  if (val instanceof Date) {
    return val.toISOString().slice(0, 10);
  }
  const str = String(val);
  return str.length >= 10 ? str.slice(0, 10) : str;
}

export function mapAdminRow(row: Record<string, unknown>): AdminUser {
  return {
    id_admin: Number(row.id_admin),
    username: String(row.username || ""),
    nama_lengkap: String(row.nama_lengkap || "Admin TK DWP Medalem"),
  };
}

export function mapGuruRow(row: Record<string, unknown>): Guru {
  return {
    id_guru: Number(row.id_guru),
    nip: String(row.nip || ""),
    nama_guru: String(row.nama_guru || ""),
    jabatan: String(row.jabatan || "Guru Kelas"),
    alamat_guru: String(row.alamat_guru || ""),
    jns_kel_guru: row.jns_kel_guru === "L" ? "L" : "P",
    password_guru: String(row.password_guru || ""),
    foto: String(row.foto || "/images/teacher2.png"),
  };
}

export function mapSiswaRow(row: Record<string, unknown>): Siswa {
  return {
    id_siswa: Number(row.id_siswa),
    nisn: String(row.nisn || ""),
    nama_siswa: String(row.nama_siswa || ""),
    kelas: String(row.kelas || "TK B - Pelangi"),
    alamat_siswa: String(row.alamat_siswa || ""),
    jenis_kelamin: row.jenis_kelamin === "L" ? "L" : "P",
    password_siswa: String(row.password_siswa || ""),
    tinggi_badan: Number(row.tinggi_badan || 0),
    berat_badan: Number(row.berat_badan || 0),
    nama_ortu: String(row.nama_ortu || ""),
    notelp_ortu: String(row.notelp_ortu || ""),
    foto: row.foto ? String(row.foto) : null,
  };
}

export function mapKegiatanRow(row: Record<string, unknown>): InformasiKegiatan {
  return {
    id_kegiatan: Number(row.id_kegiatan),
    nama_kegiatan: String(row.nama_kegiatan || ""),
    deskripsi: String(row.deskripsi || ""),
    kategori_kegiatan: String(row.kategori_kegiatan || "Kegiatan Sekolah"),
    dokumentasi: String(row.dokumentasi || "/images/gallery-1.jpg"),
    tgl_kegiatan: normalizeDateString(row.tgl_kegiatan),
  };
}

export function mapBarangRow(row: Record<string, unknown>): BarangBawaan {
  return {
    id_barang: Number(row.id_barang),
    nama_barang: String(row.nama_barang || ""),
    info_kegiatan: String(row.info_kegiatan || ""),
    catatan: String(row.catatan || ""),
    tgl_bawa: normalizeDateString(row.tgl_bawa),
  };
}

export function mapNilaiRow(row: Record<string, unknown>): NilaiEvaluasi {
  return {
    id_nilai: Number(row.id_nilai),
    id_siswa: Number(row.id_siswa),
    nilai: Number(row.nilai || 0),
    kategori: String(row.kategori || ""),
    deskripsi: String(row.deskripsi || ""),
    tgl_input: normalizeDateString(row.tgl_input),
  };
}

export function formatDbError(err: unknown, duplicateMsg?: string): string {
  if (err && typeof err === "object") {
    const code = (err as { code?: string }).code;
    if (code === "23505" && duplicateMsg) {
      return duplicateMsg;
    }
    const msg = (err as { message?: string }).message;
    if (msg) return msg;
  }
  return "Terjadi kesalahan pada server database Neon PostgreSQL.";
}
