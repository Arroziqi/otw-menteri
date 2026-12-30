import type { Meta, StoryObj } from '@storybook/react-vite';
import { Latar } from './Latar';

const meta = { title: 'Atoms/Latar', component: Latar, parameters: { docs: { story: { inline: false, height: '360px' } } } } satisfies Meta<typeof Latar>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Berlapis: Cerita = {};
