import { TeksRumus } from '../atoms/TeksRumus';
interface Props {
  /** Huruf pilihan A–E. */
  huruf: string;
  teks: string;
  dipilih: boolean;
  /** Ditampilkan saat pembahasan. */
  status?: 'benar' | 'keliru';
  /** Alasan singkat saat pembahasan. */
  alasan?: string;
  /** Jawaban tidak bisa diubah lagi. */
  kunciMati: boolean;
  onPilih: () => void;
}
/** Satu pilihan jawaban (peran radio). */
export const OptionItem = ({ huruf, teks, dipilih, status, alasan, kunciMati, onPilih }: Props) => (
  <button type="button" role="radio" aria-checked={dipilih} disabled={kunciMati} className={`opsi ${status ?? ''}`} onClick={onPilih}>
    <b>{huruf}</b>
    <span><TeksRumus teks={teks} />{alasan && <small><TeksRumus teks={alasan} /></small>}</span>
  </button>
);
