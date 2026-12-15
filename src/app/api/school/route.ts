import { NextResponse } from "next/server";
import {
  dbQuery,
  formatDbError,
  isDatabaseConfigured,
  isNeonConnection,
  mapAdminRow,
  mapBarangRow,
  mapGuruRow,
  mapKegiatanRow,
  mapNilaiRow,
  mapSiswaRow,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDatabaseConfigured) {
    return NextResponse.json({
      configured: false,
      provider: "local",
    });
  }

  try {
    const [
      adminRows,
      guruRows,
      siswaRows,
      kegiatanRows,
      barangRows,
      nilaiRows,
    ] = await Promise.all([
      dbQuery(
        "SELECT id_admin, username, nama_lengkap FROM public.admin ORDER BY id_admin ASC"
      ),
      dbQuery("SELECT * FROM public.guru ORDER BY id_guru ASC"),
      dbQuery("SELECT * FROM public.siswa ORDER BY id_siswa ASC"),
      dbQuery(
        "SELECT * FROM public.informasi_kegiatan ORDER BY tgl_kegiatan DESC, id_kegiatan DESC"
      ),
      dbQuery(
        "SELECT * FROM public.barang_bawaan ORDER BY tgl_bawa ASC, id_barang ASC"
      ),
      dbQuery(
        "SELECT * FROM public.nilai ORDER BY tgl_input DESC, id_nilai DESC"
      ),
    ]);

    return NextResponse.json({
      configured: true,
      provider: isNeonConnection ? "neon" : "postgres",
      data: {
        admin: adminRows.map(mapAdminRow),
        guru: guruRows.map(mapGuruRow),
        siswa: siswaRows.map(mapSiswaRow),
        informasi_kegiatan: kegiatanRows.map(mapKegiatanRow),
        barang_bawaan: barangRows.map(mapBarangRow),
        nilai: nilaiRows.map(mapNilaiRow),
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        configured: true,
        error: formatDbError(err),
      },
      { status: 500 }
    );
  }
}
