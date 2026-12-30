import type { Meta, StoryObj } from '@storybook/react-vite';
import { Ilustrasi } from './Ilustrasi';

const meta = { title: 'Atoms/Ilustrasi', component: Ilustrasi, args: { nama: 'kosong' } } satisfies Meta<typeof Ilustrasi>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Kosong: Cerita = {};
export const Trofi: Cerita = { args: { nama: 'trofi' } };
export const Buku: Cerita = { args: { nama: 'buku' } };
