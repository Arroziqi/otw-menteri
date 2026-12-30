import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenaraStatis } from './MenaraStatis';

const anak = ['01', '02', '03', '04', '05', '06'].map((modul, i) => ({ modul, judul: `Modul ${modul}`, href: i < 4 ? '#' : undefined, selesai: i < 2 }));
const meta = { title: 'Organisms/MenaraStatis', component: MenaraStatis, args: { anak }, decorators: [(S) => <div className="hero" style={{ height: 260 }}><S /></div>] } satisfies Meta<typeof MenaraStatis>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const Tangga: Cerita = {};
