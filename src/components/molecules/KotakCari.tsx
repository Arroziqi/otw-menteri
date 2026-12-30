import { Ikon } from '../atoms/Ikon';

/** Kotak cari dengan ikon. */
export const KotakCari = ({ label, nilai, onUbah }: {
  /** Label aksesibel sekaligus teks bayangan. */
  label: string;
  nilai: string;
  onUbah: (nilai: string) => void;
}) => (
  <label className="kotak-cari">
    <Ikon nama="cari" />
    <input type="search" aria-label={label} placeholder={label} value={nilai} onChange={(e) => onUbah(e.target.value)} />
  </label>
);
