import { NextResponse } from "next/server";
import { dbQuery, formatDbError, mapBarangRow } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rows = await dbQuery(
      `INSERT INTO public.barang_bawaan
        (nama_barang, info_kegiatan, catatan, tgl_bawa)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        String(body.nama_barang || "").trim(),
        String(body.info_kegiatan || "").trim(),
        String(body.catatan || "").trim(),
        String(body.tgl_bawa || new Date().toISOString().slice(0, 10)),
      ]
    );
    return NextResponse.json({ data: mapBarangRow(rows[0]) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: formatDbError(err) },
      { status: 400 }
    );
  }
}
