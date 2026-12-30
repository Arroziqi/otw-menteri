import type { Meta, StoryObj } from '@storybook/react-vite';
import { PunggungBuku } from './PunggungBuku';

const meta = { title: 'Molecules/PunggungBuku', component: PunggungBuku, args: { modul: '07', judul: 'Sejarah Perjuangan & Nasionalisme', href: '#' }, decorators: [(S) => <div className="lemari"><S /></div>] } satisfies Meta<typeof PunggungBuku>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Siap: Cerita = {};
export const Selesai: Cerita = { args: { modul: '01', judul: 'Sejarah Lahirnya Pancasila', selesai: true } };
export const BelumAda: Cerita = { args: { modul: '06', judul: 'NKRI & Bhinneka', href: undefined } };
