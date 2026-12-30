import type { Meta, StoryObj } from '@storybook/react-vite';
import { Quiz } from './Quiz';
import data from '../../content/soal/00-diagnostik.json';
import type { SetSoal } from '../../lib/types';
const set = data as unknown as SetSoal;

const meta = { title: 'Organisms/Quiz', component: Quiz, args: { id: 'storybook', set: { ...set, soal: set.soal.slice(0, 5) } } } satisfies Meta<typeof Quiz>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Awal: Cerita = {};
