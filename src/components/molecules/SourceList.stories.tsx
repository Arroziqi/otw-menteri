import type { Meta, StoryObj } from '@storybook/react-vite';
import { SourceList } from './SourceList';

const meta = { title: 'Molecules/SourceList', component: SourceList, args: { sumber: [{ id: 1, judul: 'Contoh sumber', url: 'https://example.com', diakses: '2026-12-29' }] } } satisfies Meta<typeof SourceList>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Satu: Cerita = {};
