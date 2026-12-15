import { NextResponse } from "next/server";
import { dbQuery, formatDbError, mapGuruRow } from "@/lib/db";

export const dynamic = "force-dynamic";

const ALLOWED_FIELDS = [
  "nip",
  "nama_guru",
  "jabatan",
  "alamat_guru",
  "jns_kel_guru",
  "password_guru",
  "foto",
] as const;

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idGuru = Number(id);
    const body = (await request.json()) as Record<string, unknown>;

    const setClauses: string[] = [];
    const values: unknown[] = [];

    for (const field of ALLOWED_FIELDS) {
      if (field in body && body[field] !== undefined) {
        values.push(body[field]);
        setClauses.push(`${field} = $${values.length}`);
      }
    }

    if (setClauses.length === 0) {
      return NextResponse.json(
        { error: "Tidak ada data yang diperbarui." },
        { status: 400 }
      );
    }

    values.push(idGuru);
    const rows = await dbQuery(
      `UPDATE public.guru SET ${setClauses.join(", ")} WHERE id_guru = $${
        values.length
      } RETURNING *`,
      values
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Data guru tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: mapGuruRow(rows[0]) });
  } catch (err) {
    return NextResponse.json(
      {
        error: formatDbError(
          err,
          "NIP Guru sudah digunakan oleh tenaga pendidik lain."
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
    await dbQuery("DELETE FROM public.guru WHERE id_guru = $1", [Number(id)]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: formatDbError(err) },
      { status: 400 }
    );
  }
}
