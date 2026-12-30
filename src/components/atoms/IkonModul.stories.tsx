import type { Meta, StoryObj } from '@storybook/react-vite';
import { IkonModul } from './IkonModul';

const meta = { title: 'Atoms/IkonModul', component: IkonModul, args: { modul: '01' } } satisfies Meta<typeof IkonModul>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Satu: Cerita = {};
export const Semua: Cerita = { render: () => <div className="baris">{['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', 'target'].map((m) => <IkonModul key={m} modul={m} />)}</div> };
