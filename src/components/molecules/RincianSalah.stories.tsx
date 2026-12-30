import type { Meta, StoryObj } from '@storybook/react-vite';
import { RincianSalah } from './RincianSalah';

const meta = { title: 'Molecules/RincianSalah', component: RincianSalah, args: { nomor: 1, soal: 'Kapan Pancasila disahkan?', benar: '18 Agustus 1945', alasan: 'Disahkan PPKI bersama UUD.', pilih: '1 Juni 1945' } } satisfies Meta<typeof RincianSalah>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const Tertutup: Cerita = {};
export const Terbuka: Cerita = { args: { awalTerbuka: true } };
