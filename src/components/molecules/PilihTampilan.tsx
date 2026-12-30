import { Ikon, type NamaIkon } from '../atoms/Ikon';

interface Props<T extends NamaIkon> {
  /** Nama kelompok tombol untuk pembaca layar. */
  label: string;
  /** Daftar `[nilai, nama tampilan]`; nilai sekaligus nama ikon. */
  pilihan: [T, string][];
  /** Nilai yang sedang dipilih. */
  nilai: T;
  onPilih: (nilai: T) => void;
}
/** Tombol ikon bersegmen untuk memilih satu cara tampil. Nama tampilan jadi label aksesibel dan tooltip. */
export function PilihTampilan<T extends NamaIkon>({ label, pilihan, nilai, onPilih }: Props<T>) {
  return (
    <div className="pilih-tampilan" role="group" aria-label={label}>
      {pilihan.map(([v, teks]) => <button key={v} type="button" aria-label={teks} title={teks} aria-pressed={v === nilai} onClick={() => onPilih(v)}><Ikon nama={v} /></button>)}
    </div>
  );
}
