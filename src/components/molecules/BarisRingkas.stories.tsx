import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarisRingkas } from './BarisRingkas';

const meta = { title: 'Molecules/BarisRingkas', component: BarisRingkas, args: { nomor: '01', judul: 'Sejarah Lahirnya Pancasila', keterangan: '20 soal · 18 menit', href: '#', cap: 'Belum dicoba' }, decorators: [(S) => <div className="ringkas"><S /></div>] } satisfies Meta<typeof BarisRingkas>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const Baru: Cerita = {};
export const Selesai: Cerita = { args: { status: 'selesai', cap: 'Skor 85/100' } };
export const BelumAda: Cerita = { args: { href: undefined, cap: 'Segera' } };
