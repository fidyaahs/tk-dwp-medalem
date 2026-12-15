import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { neon } from "@neondatabase/serverless";
import pg from "pg";

const { Client } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

function loadEnvFile(filename) {
  const filePath = path.join(rootDir, filename);
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

const connectionString = (
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  ""
).trim();

if (
  !connectionString ||
  connectionString.includes("ep-xxxx") ||
  connectionString.includes("user:password")
) {
  console.error(
    "❌ DATABASE_URL belum diatur di .env.local atau .env.\n" +
      "Silakan salin Connection String dari Neon Console (atau PostgreSQL lokal) ke file .env.local:\n" +
      'DATABASE_URL="postgresql://..."'
  );
  process.exit(1);
}

const isCloudHost =
  connectionString.includes("neon.tech") ||
  connectionString.includes("neon.build");

/**
 * Untuk migrasi DDL (CREATE TABLE, CREATE INDEX), gunakan koneksi direct
 * (tanpa -pooler PgBouncer) sesuai rekomendasi resmi Neon.
 */
function toDirectMigrationUrl(urlStr) {
  const parsed = new URL(urlStr);
  if (isCloudHost) {
    parsed.hostname = parsed.hostname.replace("-pooler.", ".");
    if (parsed.searchParams.get("sslmode") === "require") {
      parsed.searchParams.set("sslmode", "verify-full");
    }
  }
  return parsed.toString();
}

function buildClientConfig(urlStr) {
  const directUrl = toDirectMigrationUrl(urlStr);
  const needsExplicitSsl = isCloudHost && !directUrl.includes("sslmode=");
  return needsExplicitSsl
    ? { connectionString: directUrl, ssl: { rejectUnauthorized: false } }
    : { connectionString: directUrl };
}

function splitSqlStatements(sqlText) {
  const withoutComments = sqlText
    .split(/\r?\n/)
    .filter((line) => !line.trim().startsWith("--"))
    .join("\n");

  return withoutComments
    .split(/;\s*(?:\n|$)/)
    .map((stmt) => stmt.trim())
    .filter((stmt) => stmt.length > 0);
}

async function ensureDatabaseExists(urlStr) {
  const parsed = new URL(urlStr);
  const targetDb = decodeURIComponent(parsed.pathname.replace(/^\//, ""));
  if (!targetDb) {
    throw new Error("Nama database tidak ditemukan pada DATABASE_URL.");
  }

  const probeClient = new Client(buildClientConfig(urlStr));

  try {
    await probeClient.connect();
    await probeClient.end();
    return;
  } catch (err) {
    try {
      await probeClient.end();
    } catch {
      // ignore
    }
    if (
      err &&
      (err.code === "3D000" || String(err.message).includes("does not exist"))
    ) {
      console.log(
        `ℹ️ Database "${targetDb}" belum ada, mencoba membuat otomatis...`
      );
      const adminUrl = new URL(urlStr);
      adminUrl.pathname = isCloudHost ? "/neondb" : "/postgres";
      const adminClient = new Client(buildClientConfig(adminUrl.toString()));
      await adminClient.connect();
      const safeDbIdent = `"${targetDb.replace(/"/g, '""')}"`;
      await adminClient.query(`CREATE DATABASE ${safeDbIdent}`);
      await adminClient.end();
      console.log(`✅ Database "${targetDb}" berhasil dibuat!`);
      return;
    }
    throw err;
  }
}

async function main() {
  const schemaPath = path.join(rootDir, "db", "schema.sql");
  const schemaSql = fs.readFileSync(schemaPath, "utf8");
  const statements = splitSqlStatements(schemaSql);

  await ensureDatabaseExists(connectionString);

  const client = new Client(buildClientConfig(connectionString));
  await client.connect();

  const dbInfo = await client.query(
    "SELECT current_database() AS db_name, current_user AS db_user"
  );
  console.log(
    `🔗 Terhubung ke Neon PostgreSQL: database="${dbInfo.rows[0].db_name}" (user="${dbInfo.rows[0].db_user}")`
  );

  const shouldReset = process.argv.includes("--reset");

  await client.query("BEGIN");
  try {
    if (shouldReset) {
      await client.query(
        "TRUNCATE TABLE public.nilai, public.informasi_kegiatan, public.barang_bawaan, public.siswa, public.guru, public.admin RESTART IDENTITY CASCADE"
      );
      console.log("🔄 Data lama dibersihkan, mengisi ulang dengan data resmi TK DWP Medalem...");
    }
    for (const stmt of statements) {
      await client.query(stmt);
    }
    await client.query("COMMIT");
  } catch (txErr) {
    await client.query("ROLLBACK");
    throw txErr;
  }

  const summary = await client.query(`
    SELECT
      (SELECT COUNT(*)::int FROM public.admin) AS admin_count,
      (SELECT COUNT(*)::int FROM public.guru) AS guru_count,
      (SELECT COUNT(*)::int FROM public.siswa) AS siswa_count,
      (SELECT COUNT(*)::int FROM public.informasi_kegiatan) AS kegiatan_count,
      (SELECT COUNT(*)::int FROM public.barang_bawaan) AS barang_count,
      (SELECT COUNT(*)::int FROM public.nilai) AS nilai_count
  `);

  console.log("✅ Skema tabel & data awal TK DWP Medalem siap digunakan!");
  console.table(summary.rows);

  await client.end();

  if (isCloudHost) {
    const sql = neon(connectionString);
    const ping = await sql.query(
      "SELECT current_database() AS db, (SELECT COUNT(*)::int FROM public.siswa) AS siswa, (SELECT COUNT(*)::int FROM public.guru) AS guru, (SELECT COUNT(*)::int FROM public.nilai) AS nilai"
    );
    console.log(
      "🚀 Verifikasi driver HTTP @neondatabase/serverless (Pooled URL Vercel Ready) sukses:",
      ping[0]
    );
  }
}

main().catch((err) => {
  console.error("❌ Gagal menjalankan setup database:", err.message || err);
  process.exit(1);
});
