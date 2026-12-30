import type { Meta, StoryObj } from '@storybook/react-vite';
import { PeringatanSimpan } from './PeringatanSimpan';

const meta = { title: 'Molecules/PeringatanSimpan', component: PeringatanSimpan } satisfies Meta<typeof PeringatanSimpan>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const Diblokir: Cerita = { args: { keadaan: 'diblokir' } };
export const Penuh: Cerita = { args: { keadaan: 'penuh' } };
