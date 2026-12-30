import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ganti } from '../../lib/gerak';
import { KotakCari } from '../molecules/KotakCari';
import { PilihTampilan } from '../molecules/PilihTampilan';
import type { NamaIkon } from '../atoms/Ikon';
import { cocok } from '../../lib/cari';
import * as store from '../../lib/catatan';

export interface CaraTampil<T> {
  /** Sekaligus nama ikon tombolnya. */
  id: NamaIkon;
  /** Label aksesibel tombol. */
  label: string;
  render: (isi: T[]) => ReactNode;
}
export interface Kelompok<T> {
  judul: string;
  /** Butir yang masuk kelompok ini. */
  punya: (butir: T) => boolean;
  /** Tampil bila kelompok tidak punya butir sama sekali. Tanpa nilai: kelompok disembunyikan. */
  kosong?: ReactNode;
}
interface Props<T> {
  /** Kunci `localStorage` untuk pilihan tampilan: `tampilan-<kunci>`. */
  kunci: string;
  /** Nama butir, mis. "modul", untuk label pencarian. */
  nama: string;
  isi: T[];
  /** Teks yang dicari pada satu butir. */
  teks: (butir: T) => string;
  /** Pilihan tampilan; yang pertama jadi bawaan. */
  cara: CaraTampil<T>[];
  /** Judul di kiri bilah alat. */
  judul?: ReactNode;
  /** Bagi hasil ke beberapa bagian berjudul. */
  kelompok?: Kelompok<T>[];
}
/** Daftar dengan pencarian dan beberapa cara tampil. Dipakai semua daftar di situs. */
export function DaftarPintar<T>({ kunci, nama, isi, teks, cara, judul, kelompok }: Props<T>) {
  const badan = useRef<HTMLDivElement>(null);
  const [pilih, setPilih] = useState(cara[0].id);
  const [kata, setKata] = useState('');
  useEffect(() => setPilih(store.tampilanDaftar(kunci, cara.map((c) => c.id))), [kunci]);
  const hasil = kata.trim() ? isi.filter((b) => cocok(teks(b), kata.trim())) : isi;
  const kini = cara.find((c) => c.id === pilih) ?? cara[0];
  return (
    <div className="daftar-pintar">
      <div className="bilah">
        {judul}
        <div className="bilah-alat">
          <KotakCari label={`Cari ${nama}`} nilai={kata} onUbah={setKata} />
          {cara.length > 1 && <PilihTampilan label={`Tampilan ${nama}`} pilihan={cara.map((c): [NamaIkon, string] => [c.id, c.label])} nilai={kini.id} onPilih={(t) => { if (t === kini.id) return; ganti(badan.current, () => setPilih(t)); store.simpanTampilanDaftar(kunci, t); }} />}
        </div>
      </div>
      <p className="sr" role="status">{kata.trim() ? `${hasil.length} ${nama} ditemukan` : ''}</p>
      <div ref={badan}>
        {kata.trim() && !hasil.length
          ? <p className="redup kosong-cari">Tidak ada {nama} yang cocok dengan “{kata}”.</p>
          : !kelompok
            ? kini.render(hasil)
            : kelompok.map((k) => {
              const x = hasil.filter(k.punya);
              if (!x.length && (kata.trim() || !k.kosong)) return null;
              return <section key={k.judul} className="kelompok" aria-label={k.judul}>{kelompok.length > 1 && <h3>{k.judul}</h3>}{x.length ? kini.render(x) : k.kosong}</section>;
            })}
      </div>
    </div>
  );
}
