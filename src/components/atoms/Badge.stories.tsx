import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = { title: 'Atoms/Badge', component: Badge, args: { text: 'Resmi' } } satisfies Meta<typeof Badge>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Netral: Cerita = {};
export const Berhasil: Cerita = { args: { text: 'Selesai', nada: 'ok' } };
export const Salah: Cerita = { args: { text: 'Belum tepat', nada: 'no' } };
export const Perhatian: Cerita = { args: { text: 'Draf', nada: 'warn' } };
