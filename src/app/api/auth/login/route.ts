import { NextResponse } from "next/server";
import { dbQuery, formatDbError, isDatabaseConfigured } from "@/lib/db";
import { ActiveSession, UserRole } from "@/types/school";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isDatabaseConfigured) {
    return NextResponse.json(
      { ok: false, error: "Database belum dikonfigurasi." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as {
      role?: UserRole;
      identifier?: string;
      password?: string;
    };

    const role = body.role;
    const cleanId = (body.identifier || "").trim();
    const cleanPass = (body.password || "").trim();

    if (!role || !cleanId || !cleanPass) {
      return NextResponse.json(
        { ok: false, error: "Mohon lengkapi identitas dan kata sandi." },
        { status: 400 }
      );
    }

    if (role === "admin") {
      const rows = await dbQuery(
        "SELECT id_admin, username, nama_lengkap FROM public.admin WHERE LOWER(username) = LOWER($1) AND password = $2 LIMIT 1",
        [cleanId, cleanPass]
      );
      if (rows.length === 0) {
        return NextResponse.json(
          { ok: false, error: "Username atau password Admin tidak sesuai." },
          { status: 401 }
        );
      }
      const found = rows[0];
      const session: ActiveSession = {
        role: "admin",
        id: Number(found.id_admin),
        identifier: String(found.username),
        name: String(found.nama_lengkap),
        subtitle: "Administrator Sekolah",
      };
      return NextResponse.json({ ok: true, session, redirectTo: "/admin" });
    }

    if (role === "guru") {
      const rows = await dbQuery(
        "SELECT id_guru, nip, nama_guru, jabatan, foto FROM public.guru WHERE nip = $1 AND password_guru = $2 LIMIT 1",
        [cleanId, cleanPass]
      );
      if (rows.length === 0) {
        return NextResponse.json(
          { ok: false, error: "NIP atau password Guru tidak ditemukan." },
          { status: 401 }
        );
      }
      const found = rows[0];
      const session: ActiveSession = {
        role: "guru",
        id: Number(found.id_guru),
        identifier: String(found.nip),
        name: String(found.nama_guru),
        subtitle: String(found.jabatan || "Tenaga Pendidik"),
        avatar: found.foto ? String(found.foto) : null,
      };
      return NextResponse.json({ ok: true, session, redirectTo: "/guru" });
    }

    const rows = await dbQuery(
      "SELECT id_siswa, nisn, nama_siswa, kelas, nama_ortu, foto FROM public.siswa WHERE nisn = $1 AND password_siswa = $2 LIMIT 1",
      [cleanId, cleanPass]
    );
    if (rows.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "NISN atau password Siswa/Orang Tua tidak sesuai.",
        },
        { status: 401 }
      );
    }
    const found = rows[0];
    const session: ActiveSession = {
      role: "siswa",
      id: Number(found.id_siswa),
      identifier: String(found.nisn),
      name: String(found.nama_siswa),
      subtitle: `${String(found.kelas)} • Wali: ${String(found.nama_ortu)}`,
      avatar: found.foto ? String(found.foto) : null,
    };
    return NextResponse.json({ ok: true, session, redirectTo: "/siswa" });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: formatDbError(err) },
      { status: 500 }
    );
  }
}
