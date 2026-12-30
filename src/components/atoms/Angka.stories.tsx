import type { Meta, StoryObj } from '@storybook/react-vite';
import { Angka } from './Angka';

const meta = { title: 'Atoms/Angka', component: Angka, args: { nilai: 150 }, decorators: [(S) => <p className="angka-besar"><S /></p>] } satisfies Meta<typeof Angka>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Naik: Cerita = {};
export const Lambat: Cerita = { args: { nilai: 35, ms: 3000 } };
