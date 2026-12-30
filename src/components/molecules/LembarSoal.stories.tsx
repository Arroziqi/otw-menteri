import type { Meta, StoryObj } from '@storybook/react-vite';
import { LembarSoal } from './LembarSoal';

const meta = { title: 'Molecules/LembarSoal', component: LembarSoal, args: { label: 'Modul 01', judul: 'Sejarah Lahirnya Pancasila', keterangan: '20 soal · 18 menit', href: '#' }, decorators: [(S) => <div className="meja-latihan"><S /></div>] } satisfies Meta<typeof LembarSoal>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Baru: Cerita = {};
export const Berjalan: Cerita = { args: { status: 'berjalan', cap: 'Sedang dikerjakan' } };
export const Selesai: Cerita = { args: { status: 'selesai', cap: 'Skor 85/100' } };
