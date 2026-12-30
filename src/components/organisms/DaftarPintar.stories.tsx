import type { Meta, StoryObj } from '@storybook/react-vite';
import { DaftarPintar } from './DaftarPintar';
import { BarisRingkas } from '../molecules/BarisRingkas';
import { Gulungan } from '../molecules/Gulungan';

const isi = ['Sejarah', 'Pembukaan UUD', 'Bela Negara'];
const baris = (x: string[]) => x.map((j, i) => <BarisRingkas key={j} nomor={String(i + 1)} judul={j} keterangan="contoh" href="#" />);
const meta = { title: 'Organisms/DaftarPintar', component: DaftarPintar<string>, args: { kunci: 'cerita', nama: 'modul', isi, teks: (x: string) => x, cara: [{ id: 'ringkas' as const, label: 'Daftar ringkas', render: (x: string[]) => <div className="ringkas">{baris(x)}</div> }, { id: 'gulungan' as const, label: 'Gulungan', render: (x: string[]) => <Gulungan>{baris(x)}</Gulungan> }], judul: <h2>Contoh daftar</h2> } } satisfies Meta<typeof DaftarPintar<string>>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const Biasa: Cerita = {};
export const Kosong: Cerita = { args: { isi: [], nama: 'paket' } };
export const Berkelompok: Cerita = { args: { kelompok: [{ judul: 'Huruf B', punya: (x: string) => x.startsWith('B') }, { judul: 'Lainnya', punya: (x: string) => !x.startsWith('B') }, { judul: 'Belum ada', punya: () => false, kosong: <p>Belum ada isi.</p> }] } };
