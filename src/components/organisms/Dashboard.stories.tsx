import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dashboard } from './Dashboard';

const meta = { title: 'Organisms/Dashboard', component: Dashboard, args: { mulai: '2027-02-02', modul: ['01', '02', '03', '04', '05', '06'].map((modul, i) => ({ modul, judul: `Modul ${modul}`, href: i < 4 ? '#' : undefined })) } } satisfies Meta<typeof Dashboard>;
export default meta;
type Cerita = StoryObj<typeof meta>;
/** Mengisi penyimpanan milik Storybook saja (asal berbeda dari situs). */
const isi = (kunci: string, nilai: unknown) => () => { localStorage.setItem(kunci, JSON.stringify(nilai)); return {}; };
export const Baru: Cerita = { loaders: [isi('dibaca', [])] };
export const SedangBelajar: Cerita = { loaders: [isi('dibaca', ['01', '02'])] };
export const DenganRiwayat: Cerita = { loaders: [isi('riwayat', [{ id: '01-contoh', judul: 'Modul 01 · Contoh paket', waktu: 1_800_000_000_000, skor: { TWK: { dapat: 75, maks: 100 } } }])] };
