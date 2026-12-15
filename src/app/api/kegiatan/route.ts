import { NextResponse } from "next/server";
import { dbQuery, formatDbError, mapKegiatanRow } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rows = await dbQuery(
      `INSERT INTO public.informasi_kegiatan
        (nama_kegiatan, deskripsi, kategori_kegiatan, dokumentasi, tgl_kegiatan)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        String(body.nama_kegiatan || "").trim(),
        String(body.deskripsi || "").trim(),
        String(body.kategori_kegiatan || "Kegiatan Sekolah").trim(),
        String(body.dokumentasi || "/images/gallery-1.jpg"),
        String(body.tgl_kegiatan || new Date().toISOString().slice(0, 10)),
      ]
    );
    return NextResponse.json({ data: mapKegiatanRow(rows[0]) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: formatDbError(err) },
      { status: 400 }
    );
  }
}
