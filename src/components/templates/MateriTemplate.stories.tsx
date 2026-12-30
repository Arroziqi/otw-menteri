import type { Meta, StoryObj } from '@storybook/react-vite';
import { MateriTemplate } from './MateriTemplate';
import data from '../../content/materi/09-bela-negara.json';
import type { Materi } from '../../lib/types';

const meta = { title: 'Templates/MateriTemplate', component: MateriTemplate, args: { m: data as unknown as Materi } } satisfies Meta<typeof MateriTemplate>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const BelaNegara: Cerita = {};
