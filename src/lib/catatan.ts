// Penyimpanan di browser. Semua akses aman bila storage kosong, rusak, atau diblokir.
import type { Huruf } from './types';
import type { Jangkar } from './stabilo';
export type Salah = Record<string, { soal: string; pilih: string; benar: string; alasan: string }>;
type Skor = Record<string, { dapat: number; maks: number }>;
export interface Riwayat {
  id: string; judul: string; waktu: number; skor: Skor;
  /** Skor per modul, kunci `TES|modul`. Tidak ada pada catatan lama. */
  rinci?: Skor;
}
/** Nilai tryout yang dikerjakan di luar situs, diisi sendiri. */
export interface TryoutLuar { waktu: number; nilai: Partial<Record<'TWK' | 'TIU' | 'TKP', number>> }
export interface Sesi { akhir: number; jawab: Record<number, Huruf>; ragu: number[] }

function ambil<T>(kunci: string, awal: T): T {
  try { return JSON.parse(localStorage.getItem(kunci) ?? '') as T; } catch { return awal; }
}
function taruh(kunci: string, nilai: unknown) {
  try { nilai === undefined ? localStorage.removeItem(kunci) : localStorage.setItem(kunci, JSON.stringify(nilai)); } catch { globalThis.dispatchEvent?.(new Event('penyimpanan-gagal')); }
}

export const baca = () => ambil<Salah>('catatan-salah', {});
export const simpan = (s: Salah) => taruh('catatan-salah', s);
export const riwayat = () => ambil<Riwayat[]>('riwayat', []);
export const tambahRiwayat = (r: Riwayat) => taruh('riwayat', [...riwayat(), r].slice(-50));
export const tryoutLuar = () => ambil<TryoutLuar[]>('tryout-luar', []);
export const simpanTryoutLuar = (t: TryoutLuar[]) => taruh('tryout-luar', t);
export const dibaca = () => ambil<string[]>('dibaca', []);
export const tandaiDibaca = (modul: string, ya: boolean) => taruh('dibaca', ya ? [...new Set([...dibaca(), modul])] : dibaca().filter((m) => m !== modul));
export const sesi = (id: string) => ambil<Sesi | null>(`sesi:${id}`, null);
export const simpanSesi = (id: string, s?: Sesi) => taruh(`sesi:${id}`, s);

export type WarnaStabilo = 'kuning' | 'oranye' | 'ungu';
export interface Stabilo extends Jangkar { id: number; bagian: string; warna: WarnaStabilo }
export interface Buku { stabilo: Stabilo[]; tanda: string[]; dibaca: string[]; posisi?: string }
export interface Tampilan { ukuran: number; serif: boolean; krem: boolean }
export const buku = (modul: string): Buku => ({ stabilo: [], tanda: [], dibaca: [], ...ambil<Partial<Buku>>(`buku:${modul}`, {}) });
export const simpanBuku = (modul: string, b: Buku) => taruh(`buku:${modul}`, b);
export const tampilan = () => ambil<Tampilan>('tampilan-baca', { ukuran: 1, serif: true, krem: false });
export const simpanTampilan = (t: Tampilan) => taruh('tampilan-baca', t);

/** Pilihan tampilan per daftar. Nilai yang tidak dikenal kembali ke pilihan pertama. */
export function tampilanDaftar<T extends string>(kunci: string, pilihan: T[]): T {
  const t = ambil<T>(`tampilan-${kunci}`, pilihan[0]);
  return pilihan.includes(t) ? t : pilihan[0];
}
export const simpanTampilanDaftar = (kunci: string, t: string) => taruh(`tampilan-${kunci}`, t);
