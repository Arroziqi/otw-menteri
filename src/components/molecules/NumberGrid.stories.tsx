import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberGrid } from './NumberGrid';

const meta = { title: 'Molecules/NumberGrid', component: NumberGrid, args: { aktif: 0, onPilih: () => {}, kotak: ['terisi', 'ragu', 'benar', 'keliru', ''].map((kelas) => ({ kelas, label: kelas || 'kosong' })) } } satisfies Meta<typeof NumberGrid>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const SemuaKeadaan: Cerita = {};
