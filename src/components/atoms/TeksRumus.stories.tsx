import type { Meta, StoryObj } from '@storybook/react-vite';
import { TeksRumus } from './TeksRumus';

const meta = { title: 'Atoms/TeksRumus', component: TeksRumus, args: { teks: 'x = akar((-5)^2) dan y = 2^(n - 1)' } } satisfies Meta<typeof TeksRumus>;
export default meta;
export const PangkatDanAkar: StoryObj<typeof meta> = {};
