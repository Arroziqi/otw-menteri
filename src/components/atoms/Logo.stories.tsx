import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const meta = { title: 'Atoms/Logo', component: Logo, args: { ukuran: 96 } } satisfies Meta<typeof Logo>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Besar: Cerita = {};
export const Kepala: Cerita = { args: { ukuran: 34 } };
