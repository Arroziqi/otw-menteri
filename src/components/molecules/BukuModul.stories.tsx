import type { Meta, StoryObj } from '@storybook/react-vite';
import { BukuModul } from './BukuModul';

const meta = { title: 'Molecules/BukuModul', component: BukuModul, args: { modul: '01', judul: 'Sejarah Lahirnya Pancasila', keterangan: 'TWK', href: '#', status: 'Siap dibaca' }, decorators: [(S) => <div className="rak"><S /></div>] } satisfies Meta<typeof BukuModul>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Siap: Cerita = {};
export const Selesai: Cerita = { args: { modul: '03', selesai: true, status: 'Selesai ✓' } };
export const BelumAda: Cerita = { args: { modul: '06', judul: 'NKRI & Bhinneka', href: undefined, status: 'Segera' } };
