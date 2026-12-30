import isi from '../../content/data/tes.json';
import { TeksRumus } from '../atoms/TeksRumus';
import { Badge } from '../atoms/Badge';
import { OptionItem } from '../molecules/OptionItem';
import { poin, terbaik } from '../../lib/nilai';
import { HURUF, type Huruf, type Soal } from '../../lib/types';
interface Props {
  /** Nomor tampil, mulai dari 1. */
  nomor: number;
  soal: Soal;
  /** Jawaban yang dipilih. */
  pilih?: Huruf;
  /** Mode pembahasan: kunci dan alasan ditampilkan. */
  selesai: boolean;
  onPilih: (h: Huruf) => void;
}
/** Satu soal dengan lima pilihan. Layarnya sengaja tenang. */
export function QuestionCard({ nomor, soal, pilih, selesai, onPilih }: Props) {
  const p = poin(soal, pilih);
  const status = (h: Huruf) => (!selesai ? undefined : h === terbaik(soal) ? 'benar' : h === pilih ? 'keliru' : undefined);
  return (
    <section className="kartu" aria-label={`Soal ${nomor}`}>
      <div className="baris">
        <Badge text={`Soal ${nomor}`} /><Badge text={soal.tes} /><Badge text={soal.kompetensi} />
        {selesai && <Badge text={p === 5 ? 'Tepat' : `Poin ${p}`} nada={p === 5 ? 'ok' : 'no'} />}
      </div>
      <p className="teks"><TeksRumus teks={soal.soal} /></p>
      {soal.tes === 'TKP' && <p className="redup">{isi.TKP.catatan}</p>}
      <div role="radiogroup" aria-label="Pilihan jawaban">
        {HURUF.map((h) => (
          <OptionItem key={h} huruf={h} teks={soal.opsi[h]} dipilih={pilih === h} status={status(h)} alasan={selesai ? soal.alasan[h] : undefined} kunciMati={selesai} onPilih={() => onPilih(h)} />
        ))}
      </div>
      {selesai && <p className="redup">Sumber: {soal.sumber}</p>}
    </section>
  );
}
