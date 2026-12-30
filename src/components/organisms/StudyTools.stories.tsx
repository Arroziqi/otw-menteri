import type { Meta, StoryObj } from '@storybook/react-vite';
import { StudyTools } from './StudyTools';

const meta = { title: 'Organisms/StudyTools', component: StudyTools, args: { modul: 'storybook', kartu: ['Pancasila disahkan PPKI pada 18 Agustus 1945'] } } satisfies Meta<typeof StudyTools>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const KartuIngatan: Cerita = {};
