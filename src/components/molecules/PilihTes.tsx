import type { CSSProperties } from 'react';
import { TES, type PilihanTes } from '../../lib/tes';

const PILIHAN: PilihanTes[] = ['Semua', ...TES];

/** Tab Semua / TWK / TIU / TKP dengan penanda yang bergeser. */
export function PilihTes({ nilai, onPilih }: {
  /** Tab aktif. */
  nilai: PilihanTes;
  /** `arah` 1 bila pindah ke kanan, -1 ke kiri, untuk animasi isi. */
  onPilih: (tes: PilihanTes, arah: 1 | -1) => void;
}) {
  const i = PILIHAN.indexOf(nilai);
  return (
    <div className="pilih-tes" role="group" aria-label="Pilih tes" style={{ '--i': i } as CSSProperties}>
      <span className="pilih-tes-penanda" aria-hidden="true" />
      {PILIHAN.map((t, n) => <button key={t} type="button" aria-pressed={t === nilai} onClick={() => t !== nilai && onPilih(t, n > i ? 1 : -1)}>{t}</button>)}
    </div>
  );
}
