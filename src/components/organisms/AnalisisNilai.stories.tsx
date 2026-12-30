import type { Meta, StoryObj } from '@storybook/react-vite';
import { AnalisisNilai } from './AnalisisNilai';

const meta = { title: 'Organisms/AnalisisNilai', component: AnalisisNilai, args: { tes: 'Semua', modul: [{ modul: '01', judul: 'Sejarah Lahirnya Pancasila', href: '#' }, { modul: '03', judul: 'Pembukaan UUD 1945', href: '#' }] } } satisfies Meta<typeof AnalisisNilai>;
export default meta;
type Cerita = StoryObj<typeof meta>;
/** Mengisi penyimpanan milik Storybook saja (asal berbeda dari situs). Angka contoh. */
const isi = (riwayat: unknown) => () => { localStorage.setItem('riwayat', JSON.stringify(riwayat)); localStorage.removeItem('tryout-luar'); return {}; };
const skor = (a: number, b: number, c: number) => ({ TWK: { dapat: a, maks: 150 }, TIU: { dapat: b, maks: 175 }, TKP: { dapat: c, maks: 225 } });
export const Kosong: Cerita = { loaders: [isi([])] };
export const Berisi: Cerita = {
  loaders: [isi([
    { id: '00-contoh', judul: 'Tryout contoh 1', waktu: 1_798_000_000_000, skor: skor(80, 120, 180), rinci: { 'TWK|01': { dapat: 45, maks: 50 }, 'TWK|03': { dapat: 35, maks: 50 } } },
    { id: '00-contoh', judul: 'Tryout contoh 2', waktu: 1_798_700_000_000, skor: skor(105, 115, 190), rinci: { 'TWK|01': { dapat: 35, maks: 50 }, 'TWK|03': { dapat: 45, maks: 50 } } },
  ])],
};
