import type { Meta, StoryObj } from '@storybook/react-vite';
import { Ikon } from './Ikon';

const meta = { title: 'Atoms/Ikon', component: Ikon, args: { nama: 'sampul' } } satisfies Meta<typeof Ikon>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const Sampul: Cerita = {};
export const Semua: Cerita = { render: () => <div className="baris">{(['sampul', 'punggung', 'ringkas', 'papan', 'gulungan', 'peta', 'kartu', 'cari'] as const).map((n) => <span key={n} title={n}><Ikon nama={n} /></span>)}</div> };
