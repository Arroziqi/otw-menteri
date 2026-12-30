import type { Meta, StoryObj } from '@storybook/react-vite';
import { Gulungan } from './Gulungan';
import { BarisRingkas } from './BarisRingkas';

const meta = { title: 'Molecules/Gulungan', component: Gulungan, args: { children: ['01', '02', '03'].map((n) => <BarisRingkas key={n} nomor={n} judul={`Paket ${n}`} keterangan="20 soal · 18 menit" href="#" />) } } satisfies Meta<typeof Gulungan>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const TigaBaris: Cerita = {};
