import { NextResponse } from "next/server";
import { dbQuery, formatDbError, mapSiswaRow } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rows = await dbQuery(
      `INSERT INTO public.siswa
        (nisn, nama_siswa, kelas, alamat_siswa, jenis_kelamin, password_siswa, tinggi_badan, berat_badan, nama_ortu, notelp_ortu, foto)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
        String(body.nisn || "").trim(),
        String(body.nama_siswa || "").trim(),
        String(body.kelas || "TK B - Pelangi").trim(),
        String(body.alamat_siswa || "").trim(),
        body.jenis_kelamin === "L" ? "L" : "P",
        String(body.password_siswa || ""),
        Number(body.tinggi_badan || 0),
        Number(body.berat_badan || 0),
        String(body.nama_ortu || "").trim(),
        String(body.notelp_ortu || "").trim(),
        body.foto ? String(body.foto) : null,
      ]
    );
    return NextResponse.json({ data: mapSiswaRow(rows[0]) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error: formatDbError(
          err,
          "NISN Siswa sudah terdaftar. Silakan gunakan NISN lain."
        ),
      },
      { status: 400 }
    );
  }
}
