import { Ilustrasi } from '../atoms/Ilustrasi';
import { ProgressBar, ProgressRing } from '../atoms/Progress';
import { perKompetensi, poin, rekap } from '../../lib/nilai';
import type { Huruf, Soal } from '../../lib/types';
interface Props {
  soal: Soal[];
  /** Jawaban per indeks soal. */
  jawab: Record<number, Huruf>;
}
/** Skor per tes dan per kompetensi, terlemah dulu. */
export function ResultSummary({ soal, jawab }: Props) {
  const tepat = soal.reduce((n, s, i) => n + poin(s, jawab[i]), 0) / (soal.length * 5);
  const lemahDulu = Object.entries(perKompetensi(soal, jawab)).sort(([, a], [, b]) => a.dapat / a.maks - b.dapat / b.maks);
  return (
    <div className="kartu">
      <div className="tengah"><Ilustrasi nama={tepat >= 0.65 ? 'trofi' : 'buku'} /><h2>Hasilmu</h2></div>
      <div className="baris" style={{ justifyContent: 'space-around' }}>
        {Object.entries(rekap(soal, jawab)).map(([tes, r]) => (
          <div key={tes} className="tengah"><ProgressRing nilai={r.dapat} maks={r.maks} /><strong>{tes}</strong><div className="redup">dari {r.maks}</div></div>
        ))}
      </div>
      <h3>Per kompetensi, terlemah dulu</h3>
      {lemahDulu.map(([nama, r]) => (
        <div key={nama}>
          <div className="baris antara redup"><span>{nama}</span><span>{r.dapat}/{r.maks}</span></div>
          <ProgressBar nilai={r.dapat} maks={r.maks} label={nama} />
        </div>
      ))}
    </div>
  );
}
