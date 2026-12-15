import { NextResponse } from "next/server";
import { dbQuery, formatDbError, mapSiswaRow } from "@/lib/db";

export const dynamic = "force-dynamic";

const ALLOWED_FIELDS = [
  "nisn",
  "nama_siswa",
  "kelas",
  "alamat_siswa",
  "jenis_kelamin",
  "password_siswa",
  "tinggi_badan",
  "berat_badan",
  "nama_ortu",
  "notelp_ortu",
  "foto",
] as const;

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idSiswa = Number(id);
    const body = (await request.json()) as Record<string, unknown>;

    const setClauses: string[] = [];
    const values: unknown[] = [];

    for (const field of ALLOWED_FIELDS) {
      if (field in body && body[field] !== undefined) {
        const val =
          field === "tinggi_badan" || field === "berat_badan"
            ? Number(body[field] || 0)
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

    values.push(idSiswa);
    const rows = await dbQuery(
      `UPDATE public.siswa SET ${setClauses.join(", ")} WHERE id_siswa = $${
        values.length
      } RETURNING *`,
      values
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Data siswa tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: mapSiswaRow(rows[0]) });
  } catch (err) {
    return NextResponse.json(
      {
        error: formatDbError(
          err,
          "NISN Siswa sudah digunakan oleh siswa lain."
        ),
      },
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
    await dbQuery("DELETE FROM public.siswa WHERE id_siswa = $1", [Number(id)]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: formatDbError(err) },
      { status: 400 }
    );
  }
}
