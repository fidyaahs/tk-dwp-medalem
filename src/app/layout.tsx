import type { Metadata } from "next";
import "./globals.css";
import { SchoolProvider } from "@/context/SchoolContext";

export const metadata: Metadata = {
  title: "TK Dharma Wanita Persatuan Medalem — Ceria, Berkarakter & Kreatif",
  description:
    "Website Resmi & Portal Akademik Terpadu TK Dharma Wanita Persatuan Medalem. Informasi kegiatan sekolah, barang bawaan siswa, dan rapor evaluasi mingguan anak.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col">
        <SchoolProvider>{children}</SchoolProvider>
      </body>
    </html>
  );
}
