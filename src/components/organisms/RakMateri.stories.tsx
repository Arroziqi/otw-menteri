import type { Meta, StoryObj } from '@storybook/react-vite';
import { RakMateri } from './RakMateri';

const daftar = ['01', '02', '03', '04', '05', '06'].map((modul) => ({ modul, judul: modul === '02' ? 'Judul modul yang panjang sekali untuk menguji sampul' : `Judul modul ${modul}`, keterangan: '8 bagian · 5 sumber', href: modul === '06' ? undefined : '#' }));
const meta = { title: 'Organisms/RakMateri', component: RakMateri, args: { kunci: 'cerita-rak', judul: <h2>Materi</h2>, daftar } } satisfies Meta<typeof RakMateri>;
export default meta;
type Cerita = StoryObj<typeof meta>;
/** Mengisi penyimpanan milik Storybook saja (asal berbeda dari situs). */
const pakai = (t: string) => () => { localStorage.setItem('tampilan-cerita-rak', JSON.stringify(t)); return {}; };
export const Sampul: Cerita = { loaders: [pakai('sampul')] };
export const RakBuku: Cerita = { loaders: [pakai('punggung')] };
export const Ringkas: Cerita = { loaders: [pakai('ringkas')] };
