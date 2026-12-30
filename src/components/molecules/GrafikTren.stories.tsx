import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { GrafikTren } from './GrafikTren';

// Angka contoh untuk Storybook saja.
const t = (label: string, a: number, b: number, c: number) => ({ label, judul: 'Contoh tryout', nilai: { TWK: a, TIU: b, TKP: c }, mentah: { TWK: `${a}/100`, TIU: `${b}/100`, TKP: `${c}/100` } });
const Coba = (a: Parameters<typeof GrafikTren>[0]) => { const [f, set] = useState(a.fokus); return <GrafikTren {...a} fokus={f} onFokus={set} />; };
const meta = {
  title: 'Molecules/GrafikTren', component: GrafikTren,
  args: { seri: [{ id: 'TWK', nama: 'TWK' }, { id: 'TIU', nama: 'TIU' }, { id: 'TKP', nama: 'TKP' }], titik: [t('1 Jan', 50, 70, 80), t('8 Jan', 62, 68, 82), t('15 Jan', 70, 80, 78)] },
  render: (a) => <Coba {...a} />,
} satisfies Meta<typeof GrafikTren>;
export default meta;
export const TigaSeri: StoryObj<typeof meta> = {};
export const DenganAmbang: StoryObj<typeof meta> = { args: { fokus: 'TWK', ambang: { nilai: 43, label: 'Contoh garis ambang' } } };
export const SatuTitik: StoryObj<typeof meta> = { args: { titik: [t('1 Jan', 50, 70, 80)] } };
