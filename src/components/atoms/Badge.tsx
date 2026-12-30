interface Props {
  /** Teks label. */
  text: string;
  /** Warna makna: berhasil, salah, atau perhatian. Tanpa nilai: netral. */
  nada?: 'ok' | 'no' | 'warn';
}
/** Label kecil untuk status dan kategori. */
export const Badge = ({ text, nada }: Props) => <span className={nada ? `badge badge-${nada}` : 'badge'}>{text}</span>;
