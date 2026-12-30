import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../atoms/Button';
import { Lipat } from './Lipat';

const Coba = ({ awal }: { awal: boolean }) => { const [b, set] = useState(awal); return <><Button onClick={() => set(!b)}>{b ? 'Tutup' : 'Buka'}</Button><Lipat buka={b}><p className="kartu">Isi panel.</p></Lipat></>; };
const meta = { title: 'Molecules/Lipat', component: Lipat, args: { buka: false, children: null }, render: (a) => <Coba awal={a.buka} /> } satisfies Meta<typeof Lipat>;
export default meta;
export const Tertutup: StoryObj<typeof meta> = {};
export const Terbuka: StoryObj<typeof meta> = { args: { buka: true } };
