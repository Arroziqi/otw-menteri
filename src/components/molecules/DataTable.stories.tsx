import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable } from './DataTable';

const meta = { title: 'Molecules/DataTable', component: DataTable, args: { kolom: ['Tes', 'Soal'], baris: [['TWK', '30'], ['TIU', '35']] } } satisfies Meta<typeof DataTable>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Ringkas: Cerita = {};
