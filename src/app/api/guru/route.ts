import { NextResponse } from "next/server";
import { dbQuery, formatDbError, mapGuruRow } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rows = await dbQuery(
      `INSERT INTO public.guru
        (nip, nama_guru, jabatan, alamat_guru, jns_kel_guru, password_guru, foto)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        String(body.nip || "").trim(),
        String(body.nama_guru || "").trim(),
        String(body.jabatan || "Guru Kelas").trim(),
        String(body.alamat_guru || "").trim(),
        body.jns_kel_guru === "L" ? "L" : "P",
        String(body.password_guru || ""),
        String(body.foto || "/images/teacher2.png"),
      ]
    );
    return NextResponse.json({ data: mapGuruRow(rows[0]) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error: formatDbError(
          err,
          "NIP Guru sudah terdaftar. Silakan gunakan NIP lain."
        ),
      },
      { status: 400 }
    );
  }
}
