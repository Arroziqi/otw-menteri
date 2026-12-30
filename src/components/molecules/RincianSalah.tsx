import { TeksRumus } from '../atoms/TeksRumus';
/** Soal yang pernah salah dalam bentuk baris yang bisa dibuka. */
export const RincianSalah = ({ nomor, soal, benar, alasan, pilih, awalTerbuka = false }: {
  nomor: number;
  soal: string;
  /** Jawaban yang tepat. */
  benar: string;
  alasan: string;
  /** Jawaban yang dulu dipilih. */
  pilih: string;
  /** Mulai dalam keadaan terbuka. */
  awalTerbuka?: boolean;
}) => (
  <details className="rincian" open={awalTerbuka}>
    <summary><b>{nomor}</b><span><TeksRumus teks={soal} /></span></summary>
    <p><strong><TeksRumus teks={benar} /></strong><br /><TeksRumus teks={alasan} /><small>Jawabanmu: <TeksRumus teks={pilih} /></small></p>
  </details>
);
