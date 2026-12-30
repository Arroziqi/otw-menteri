import type { ButtonHTMLAttributes } from 'react';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `utama` untuk aksi pokok, `garis` untuk pendamping, `aksen` untuk yang harus menonjol. */
  varian?: 'utama' | 'garis' | 'aksen';
}
/** Tombol dasar. Semua atribut `<button>` diteruskan. */
export const Button = ({ varian = 'utama', ...p }: Props) => <button type="button" className={`btn btn-${varian}`} {...p} />;
