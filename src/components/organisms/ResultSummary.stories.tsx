import type { Meta, StoryObj } from '@storybook/react-vite';
import { ResultSummary } from './ResultSummary';
import data from '../../content/soal/00-diagnostik.json';
import type { SetSoal } from '../../lib/types';
const set = data as unknown as SetSoal;
import { terbaik } from '../../lib/nilai';

const meta = { title: 'Organisms/ResultSummary', component: ResultSummary, args: { soal: set.soal.slice(0, 10), jawab: {} } } satisfies Meta<typeof ResultSummary>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Nol: Cerita = {};
export const Tinggi: Cerita = { args: { jawab: Object.fromEntries(set.soal.slice(0, 10).map((s, i) => [i, terbaik(s)])) } };
