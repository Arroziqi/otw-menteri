import type { Meta, StoryObj } from '@storybook/react-vite';
import { Flashcard } from './Flashcard';

const meta = { title: 'Molecules/Flashcard', component: Flashcard, args: { depan: 'Kapan Pancasila disahkan?', belakang: '18 Agustus 1945', nomor: 1 }, decorators: [(S) => <div className="satu-kartu"><S /></div>] } satisfies Meta<typeof Flashcard>;
export default meta;
type Cerita = StoryObj<typeof meta>;

export const Tertutup: Cerita = {};
export const Terbuka: Cerita = { args: { awalTerbuka: true } };
export const TeksPanjang: Cerita = { args: { depan: 'Pertanyaan panjang. '.repeat(20), belakang: 'Jawaban panjang dengan alasan. '.repeat(20) } };
