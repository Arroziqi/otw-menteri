import type { Preview } from '@storybook/react-vite';
import '../src/styles/global.css';
import '../src/lib/efek';

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    tema: { description: 'Tema warna', toolbar: { title: 'Tema', icon: 'mirror', items: [{ value: 'light', title: 'Terang' }, { value: 'dark', title: 'Gelap' }], dynamicTitle: true } },
  },
  initialGlobals: { tema: 'light' },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.dataset.theme = globals.tema;
      return <Story />;
    },
  ],
  parameters: { options: { storySort: { order: ['Pengantar', 'Atoms', 'Molecules', 'Organisms', 'Templates'] } }, controls: { expanded: true } },
};
export default preview;
