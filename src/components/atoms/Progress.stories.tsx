import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar, ProgressRing } from './Progress';

const meta = { title: 'Atoms/Progress', component: ProgressBar, subcomponents: { ProgressRing }, args: { nilai: 3, maks: 10, label: 'Modul selesai' } } satisfies Meta<typeof ProgressBar>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Batang: Cerita = {};
export const Penuh: Cerita = { args: { nilai: 10 } };
export const Cincin: Cerita = { render: () => <ProgressRing nilai={85} maks={150} /> };
export const CincinNol: Cerita = { render: () => <ProgressRing nilai={0} maks={150} /> };
