import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlatBuku } from './AlatBuku';

const meta = { title: 'Organisms/AlatBuku', component: AlatBuku, args: { modul: 'storybook' }, decorators: [(S) => <div className="meja-baca"><S /><article className="halaman-buku">{['Bagian pertama', 'Bagian kedua'].map((j, i) => <section key={j} id={`b${i}`} data-judul={j}><h2>{j}</h2><p>Pilih sebagian kalimat ini untuk menstabilo, atau ketuk pita di kanan untuk menandai halaman.</p></section>)}</article></div>], parameters: { docs: { story: { inline: false, height: '520px' } } } } satisfies Meta<typeof AlatBuku>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const DenganHalaman: Cerita = {};
