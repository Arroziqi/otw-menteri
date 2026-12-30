export const HURUF = ['A', 'B', 'C', 'D', 'E'] as const;
export type Huruf = (typeof HURUF)[number];
export interface Soal {
  id: string; tes: 'TWK' | 'TIU' | 'TKP'; modul: string; kompetensi: string; soal: string;
  opsi: Record<Huruf, string>; kunci?: Huruf; nilai?: Record<Huruf, number>;
  alasan: Record<Huruf, string>; sumber: string;
}
export interface SetSoal { judul: string; menit: number; soal: Soal[] }
export interface Tabel { kolom: string[]; baris: string[][] }
export interface Bagian { judul: string; label: 'Resmi' | 'Pendalaman'; paragraf?: string[]; butir?: string[]; tabel?: Tabel; rujukan: number[] }
export interface Sumber { id: number; judul: string; url: string; diakses: string }
export interface Materi {
  modul: string; judul: string; kompetensi: string; status: 'draf' | 'terverifikasi';
  tujuan: string[]; peta: string[]; bagian: Bagian[]; jebakan: string[]; ringkasan: string[]; sumber: Sumber[];
}
