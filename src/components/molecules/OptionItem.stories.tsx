import type { Meta, StoryObj } from '@storybook/react-vite';
import { OptionItem } from './OptionItem';

const meta = { title: 'Molecules/OptionItem', component: OptionItem, args: { huruf: 'A', teks: 'Pilihan jawaban', dipilih: false, kunciMati: false, onPilih: () => {} } } satisfies Meta<typeof OptionItem>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Biasa: Cerita = {};
export const Dipilih: Cerita = { args: { dipilih: true } };
export const Benar: Cerita = { args: { status: 'benar', kunciMati: true, alasan: 'Alasan singkat.' } };
export const Keliru: Cerita = { args: { status: 'keliru', dipilih: true, kunciMati: true, alasan: 'Alasan singkat.' } };
