import { Ilustrasi } from '../atoms/Ilustrasi';
import isi from '../../content/data/tes.json';
import type { Tes } from '../../lib/tes';

/** Keadaan kosong untuk tes yang belum punya materi atau latihan. */
export const TesKosong = ({ tes }: {
  /** Tes yang belum ada isinya. */
  tes: Tes;
}) => (
  <div className="kartu tengah">
    <Ilustrasi nama="kosong" />
    <p><strong>{isi[tes].nama}</strong><br /><span className="redup">{isi[tes].kosong}</span></p>
  </div>
);
