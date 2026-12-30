import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = { title: 'Atoms/Button', component: Button, args: { children: 'Mulai' } } satisfies Meta<typeof Button>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Utama: Cerita = {};
export const Garis: Cerita = { args: { varian: 'garis', children: 'Kembali' } };
export const Aksen: Cerita = { args: { varian: 'aksen', children: 'Daftar isi' } };
export const Nonaktif: Cerita = { args: { disabled: true } };
