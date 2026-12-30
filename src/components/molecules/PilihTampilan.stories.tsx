import type { Meta, StoryObj } from '@storybook/react-vite';
import { PilihTampilan } from './PilihTampilan';

const meta = { title: 'Molecules/PilihTampilan', component: PilihTampilan, args: { label: 'Tampilan', pilihan: [['sampul', 'Sampul'], ['punggung', 'Rak buku'], ['ringkas', 'Daftar ringkas']], nilai: 'sampul', onPilih: () => {} } } satisfies Meta<typeof PilihTampilan<'sampul' | 'punggung' | 'ringkas'>>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const Sampul: Cerita = {};
export const Ringkas: Cerita = { args: { nilai: 'ringkas' } };
