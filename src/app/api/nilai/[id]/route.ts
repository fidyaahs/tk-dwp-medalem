import { NextResponse } from "next/server";
import { dbQuery, formatDbError, mapNilaiRow } from "@/lib/db";

export const dynamic = "force-dynamic";

const ALLOWED_FIELDS = [
  "id_siswa",
  "nilai",
  "kategori",
  "deskripsi",
  "tgl_input",
] as const;

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idNilai = Number(id);
    const body = (await request.json()) as Record<string, unknown>;

    const setClauses: string[] = [];
    const values: unknown[] = [];

    for (const field of ALLOWED_FIELDS) {
      if (field in body && body[field] !== undefined) {
        const val =
          field === "id_siswa" || field === "nilai"
            ? Number(body[field])
            : body[field];
        values.push(val);
        setClauses.push(`${field} = $${values.length}`);
      }
    }

    if (setClauses.length === 0) {
      return NextResponse.json(
        { error: "Tidak ada data yang diperbarui." },
        { status: 400 }
      );
    }

    values.push(idNilai);
    const rows = await dbQuery(
      `UPDATE public.nilai SET ${setClauses.join(", ")} WHERE id_nilai = $${
        values.length
      } RETURNING *`,
      values
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Data nilai tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: mapNilaiRow(rows[0]) });
  } catch (err) {
    return NextResponse.json(
      { error: formatDbError(err) },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await dbQuery("DELETE FROM public.nilai WHERE id_nilai = $1", [Number(id)]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: formatDbError(err) },
      { status: 400 }
    );
  }
}
