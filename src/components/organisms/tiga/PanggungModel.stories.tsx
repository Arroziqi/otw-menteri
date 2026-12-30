import type { Meta, StoryObj } from '@storybook/react-vite';
import { PanggungModel } from './PanggungModel';

const meta = { title: 'Organisms/PanggungModel', component: PanggungModel, args: { modul: '05' } } satisfies Meta<typeof PanggungModel>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Gedung: Cerita = {};
export const SemuaModel: Cerita = { render: () => <div className="kisi">{['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'].map((m) => <PanggungModel key={m} modul={m} />)}</div> };
export const TanpaWebGL: Cerita = { args: { tanpa3D: true } };
