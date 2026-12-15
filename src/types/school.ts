export type UserRole = "admin" | "guru" | "siswa";

export interface AdminUser {
  id_admin: number;
  username: string;
  password?: string;
  nama_lengkap: string;
}

export interface Guru {
  id_guru: number;
  nip: string;
  nama_guru: string;
  jabatan: string;
  alamat_guru: string;
  jns_kel_guru: "L" | "P";
  password_guru: string;
  foto: string;
}

export interface Siswa {
  id_siswa: number;
  nisn: string;
  nama_siswa: string;
  kelas: string;
  alamat_siswa: string;
  jenis_kelamin: "L" | "P";
  password_siswa: string;
  tinggi_badan: number;
  berat_badan: number;
  nama_ortu: string;
  notelp_ortu: string;
  foto: string | null;
}

export interface InformasiKegiatan {
  id_kegiatan: number;
  nama_kegiatan: string;
  deskripsi: string;
  kategori_kegiatan: string;
  dokumentasi: string;
  tgl_kegiatan: string;
}

export interface BarangBawaan {
  id_barang: number;
  nama_barang: string;
  info_kegiatan: string;
  catatan: string;
  tgl_bawa: string;
}

export interface NilaiEvaluasi {
  id_nilai: number;
  id_siswa: number;
  nilai: number;
  kategori: string;
  deskripsi: string;
  tgl_input: string;
}

export interface ActiveSession {
  role: UserRole;
  id: number;
  identifier: string; // username | nip | nisn
  name: string;
  subtitle: string;
  avatar?: string | null;
}

export interface SchoolDatabase {
  admin: AdminUser[];
  guru: Guru[];
  siswa: Siswa[];
  informasi_kegiatan: InformasiKegiatan[];
  barang_bawaan: BarangBawaan[];
  nilai: NilaiEvaluasi[];
}
