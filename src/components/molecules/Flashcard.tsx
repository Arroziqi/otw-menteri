import { useState, type ReactNode } from 'react';

interface Props {
  /** Sisi pertanyaan. */
  depan: ReactNode;
  /** Sisi jawaban. */
  belakang: ReactNode;
  /** Angka di sudut kartu. */
  nomor?: number;
  /** Mulai dalam keadaan terbalik. */
  awalTerbuka?: boolean;
}
const Sudut = ({ atas, tanda }: { atas: ReactNode; tanda: string }) => (
  <>
    <span className="sudut" aria-hidden="true"><b>{atas}</b><i>{tanda}</i></span>
    <span className="sudut sudut-bawah" aria-hidden="true"><b>{atas}</b><i>{tanda}</i></span>
  </>
);

/** Kartu bergaya kartu permainan yang berbalik saat ditekan. Dua sisi ditumpuk di satu sel grid, jadi teks panjang tidak terpotong. */
export function Flashcard({ depan, belakang, nomor, awalTerbuka = false }: Props) {
  const [buka, setBuka] = useState(awalTerbuka);
  return (
    <button type="button" className="balik" data-miring aria-pressed={buka} aria-live="polite" onClick={() => setBuka(!buka)}>
      <span className="balik-miring">
        <span className="balik-dalam">
          <span className="balik-sisi balik-depan" aria-hidden={buka}>
            <Sudut atas={nomor ?? '?'} tanda="◆" />
            <span className="cap">Ingat-ingat dulu, lalu ketuk</span>
            <span>{depan}</span>
          </span>
          <span className="balik-sisi balik-belakang" aria-hidden={!buka}>
            <Sudut atas={nomor ?? '!'} tanda="★" />
            <span className="cap">Jawaban · ketuk untuk kembali</span>
            <span>{belakang}</span>
          </span>
        </span>
      </span>
    </button>
  );
}
