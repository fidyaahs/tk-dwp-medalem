/**
 * Mengompres gambar di sisi browser agar ringan, cepat dimuat, dan aman
 * disimpan langsung ke kolom PostgreSQL / Neon (maupun LocalStorage pada Mode Demo)
 * sehingga tetap berfungsi penuh saat di-deploy ke Vercel Serverless.
 */
export async function processAndUploadImage(
  file: File,
  _folder: "kegiatan" | "guru" | "siswa" = "kegiatan"
): Promise<string> {
  return compressImageToDataUrl(file, 880, 0.82);
}

function compressImageToDataUrl(
  file: File,
  maxDimension = 880,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak valid."));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function formatTanggalIndonesia(dateStr: string): string {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
