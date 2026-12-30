import type { Meta, StoryObj } from '@storybook/react-vite';
import { KotakCari } from './KotakCari';

const meta = { title: 'Molecules/KotakCari', component: KotakCari, args: { label: 'Cari modul', nilai: '', onUbah: () => {} } } satisfies Meta<typeof KotakCari>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const Kosong: Cerita = {};
export const Terisi: Cerita = { args: { nilai: 'pancasila' } };
