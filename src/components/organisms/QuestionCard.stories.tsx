import type { Meta, StoryObj } from '@storybook/react-vite';
import { QuestionCard } from './QuestionCard';
import data from '../../content/soal/00-diagnostik.json';
import type { SetSoal } from '../../lib/types';
const set = data as unknown as SetSoal;

const meta = { title: 'Organisms/QuestionCard', component: QuestionCard, args: { nomor: 1, soal: set.soal[0], selesai: false, onPilih: () => {} } } satisfies Meta<typeof QuestionCard>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Mengerjakan: Cerita = {};
export const Terpilih: Cerita = { args: { pilih: 'B' } };
export const Pembahasan: Cerita = { args: { pilih: 'B', selesai: true } };
