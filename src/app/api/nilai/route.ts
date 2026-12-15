import { NextResponse } from "next/server";
import { dbQuery, formatDbError, mapNilaiRow } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rows = await dbQuery(
      `INSERT INTO public.nilai
        (id_siswa, nilai, kategori, deskripsi, tgl_input)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        Number(body.id_siswa),
        Number(body.nilai),
        String(body.kategori || "").trim(),
        String(body.deskripsi || "").trim(),
        String(body.tgl_input || new Date().toISOString().slice(0, 10)),
      ]
    );
    return NextResponse.json({ data: mapNilaiRow(rows[0]) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: formatDbError(err) },
      { status: 400 }
    );
  }
}
