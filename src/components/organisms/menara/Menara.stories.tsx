import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menara } from './Menara';

const anak = ['01', '02', '03', '04', '05', '06'].map((modul, i) => ({ modul, judul: `Modul ${modul}`, href: i < 4 ? '#' : undefined, selesai: i < 2 }));
const meta = { title: 'Organisms/Menara', component: Menara, args: { anak }, decorators: [(S) => <div className="hero"><S /></div>] } satisfies Meta<typeof Menara>;
export default meta;
type Cerita = StoryObj<typeof meta>;
export const TigaDimensi: Cerita = {};
export const TanpaWebGL: Cerita = { args: { tanpa3D: true } };
