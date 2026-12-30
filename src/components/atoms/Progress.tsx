import type { CSSProperties } from 'react';
import { Angka } from './Angka';
const persen = (nilai: number, maks: number) => (maks ? Math.round((nilai / maks) * 100) : 0);
interface Nilai {
  /** Nilai saat ini. */
  nilai: number;
  /** Nilai penuh. */
  maks: number;
}
/** Batang kemajuan. */
export const ProgressBar = ({ nilai, maks, label }: Nilai & {
  /** Nama batang untuk pembaca layar. */
  label: string;
}) => (
  <div className="lintasan" role="progressbar" aria-label={label} aria-valuenow={nilai} aria-valuemin={0} aria-valuemax={maks}>
    <div className="isi" style={{ width: `${persen(nilai, maks)}%` }} />
  </div>
);
/** Cincin skor yang mengisi saat muncul. */
export const ProgressRing = ({ nilai, maks }: Nilai) => (
  <div className="cincin" style={{ '--p': persen(nilai, maks) } as CSSProperties}><span><Angka nilai={nilai} ms={1200} /></span></div>
);
