export interface Kotak {
  /** `terisi`, `ragu`, `benar`, `keliru`, atau kosong. */
  kelas: string;
  /** Keadaan untuk pembaca layar. */
  label: string;
}
interface Props {
  kotak: Kotak[];
  /** Indeks soal yang sedang dibuka. */
  aktif: number;
  onPilih: (i: number) => void;
}
/** Navigasi nomor soal gaya CAT. */
export const NumberGrid = ({ kotak, aktif, onPilih }: Props) => (
  <div className="nomor">
    {kotak.map((k, i) => (
      <button type="button" key={i} className={k.kelas} aria-current={i === aktif} aria-label={`Soal ${i + 1}, ${k.label}`} onClick={() => onPilih(i)}>{i + 1}</button>
    ))}
  </div>
);
