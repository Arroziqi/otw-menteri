import type { Meta, StoryObj } from '@storybook/react-vite';
import { DaftarLatihan } from './DaftarLatihan';

const daftar = ['00-diagnostik', '01-contoh', '02-contoh'].map((id) => ({ id, judul: id === '00-diagnostik' ? 'Diagnostik SKD' : `Modul ${id.slice(0, 2)} · Contoh paket`, soal: 20, menit: 18, href: '#' }));
const meta = { title: 'Organisms/DaftarLatihan', component: DaftarLatihan, args: { daftar } } satisfies Meta<typeof DaftarLatihan>;
export default meta;
type Cerita = StoryObj<typeof meta>;
/** Mengisi penyimpanan milik Storybook saja (asal berbeda dari situs). */
export const DenganRiwayat: Cerita = { loaders: [() => { localStorage.setItem('riwayat', JSON.stringify([{ id: '01-contoh', judul: 'Contoh', waktu: 1, skor: { TWK: { dapat: 75, maks: 100 } } }])); return {}; }] };
