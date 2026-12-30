import type { Meta, StoryObj } from '@storybook/react-vite';
import { ErrorLog } from './ErrorLog';

const meta = { title: 'Organisms/ErrorLog', component: ErrorLog } satisfies Meta<typeof ErrorLog>;
export default meta;
type Cerita = StoryObj<typeof meta>;
/** Mengisi penyimpanan milik Storybook saja (asal berbeda dari situs). */
const isi = (kunci: string, nilai: unknown) => () => { localStorage.setItem(kunci, JSON.stringify(nilai)); return {}; };
export const Kosong: Cerita = { loaders: [isi('catatan-salah', {})] };
export const Terisi: Cerita = { loaders: [isi('catatan-salah', { a: { soal: 'Pancasila disahkan pada …', pilih: '1 Juni 1945', benar: '18 Agustus 1945', alasan: 'Disahkan PPKI.' }, b: { soal: 'UUD 1945 disahkan oleh …', pilih: 'BPUPK', benar: 'PPKI', alasan: 'BPUPK hanya merancang.' } })] };
