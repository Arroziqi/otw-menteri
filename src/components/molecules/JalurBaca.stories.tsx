import type { Meta, StoryObj } from '@storybook/react-vite';
import { JalurBaca } from './JalurBaca';

const pos = ['Tujuan belajar', 'Peta konsep', 'Sidang BPUPK', 'Piagam Jakarta', 'Ringkasan cepat'].map((judul, i) => ({ id: `b${i}`, nomor: i + 1, judul, maju: i === 2 ? 0.4 : 0, selesai: i < 2, tanda: i === 3, aktif: i === 2 }));
const meta = { title: 'Molecules/JalurBaca', component: JalurBaca, args: { pos }, decorators: [(S) => <div style={{ maxWidth: '17rem' }}><S /></div>] } satisfies Meta<typeof JalurBaca>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const SedangDibaca: Cerita = {};
export const Tamat: Cerita = { args: { pos: pos.map((p) => ({ ...p, selesai: true, aktif: false })) } };
