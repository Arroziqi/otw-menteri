import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { PilihTes } from './PilihTes';
import type { PilihanTes } from '../../lib/tes';

const Coba = ({ awal }: { awal: PilihanTes }) => { const [t, set] = useState(awal); return <PilihTes nilai={t} onPilih={set} />; };
const meta = { title: 'Molecules/PilihTes', component: PilihTes, args: { nilai: 'Semua', onPilih: () => {} }, render: (a) => <Coba awal={a.nilai} /> } satisfies Meta<typeof PilihTes>;
export default meta;
export const Bawaan: StoryObj<typeof meta> = {};
export const TIU: StoryObj<typeof meta> = { args: { nilai: 'TIU' } };
