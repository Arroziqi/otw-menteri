import type { Meta, StoryObj } from '@storybook/react-vite';
import { TesKosong } from './TesKosong';

const meta = { title: 'Molecules/TesKosong', component: TesKosong, args: { tes: 'TKP' } } satisfies Meta<typeof TesKosong>;
export default meta;
export const TKP: StoryObj<typeof meta> = {};
