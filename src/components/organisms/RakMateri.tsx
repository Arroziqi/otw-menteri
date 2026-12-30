import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PilihTes } from '../molecules/PilihTes';
import { TesKosong } from '../molecules/TesKosong';
import { TES, tesModul, useTes, type PilihanTes } from '../../lib/tes';
import { ganti } from '../../lib/gerak';
import { BukuModul } from '../molecules/BukuModul';
import { PunggungBuku } from '../molecules/PunggungBuku';
import { BarisRingkas } from '../molecules/BarisRingkas';
import { DaftarPintar } from './DaftarPintar';
import * as store from '../../lib/catatan';

export interface ModulRak {
  modul: string;
  judul: string;
  keterangan: string;
  /** Kosong bila materinya belum ada. */
  href?: string;
}

/** Daftar modul: sampul di lemari, punggung buku, atau ringkas, dengan pencarian, dibagi per tes. Status baca diambil dari `localStorage`. */
export function RakMateri({ kunci, judul, daftar, tes }: {
  /** Kunci pilihan tampilan. */
  kunci: string;
  /** Judul di bilah alat. */
  judul: ReactNode;
  daftar: ModulRak[];
  /** Tab tes yang diatur induk. Tanpa nilai: rak menampilkan tabnya sendiri. */
  tes?: PilihanTes;
}) {
  const [sendiri, setSendiri] = useTes();
  const pilihan = tes ?? sendiri;
  const badan = useRef<HTMLDivElement>(null);
  const [dibaca, setDibaca] = useState<string[]>([]);
  useEffect(() => setDibaca(store.dibaca()), []);
  const status = (m: ModulRak) => (dibaca.includes(m.modul) ? 'Selesai ✓' : m.href ? 'Siap dibaca' : 'Segera');
  const kini = pilihan === 'Semua' ? TES : [pilihan];
  return (
    <>
    {!tes && <PilihTes nilai={sendiri} onPilih={(t, arah) => ganti(badan.current, () => setSendiri(t), arah)} />}
    <div ref={badan}>
    <DaftarPintar
      kunci={kunci}
      nama="modul"
      judul={judul}
      isi={daftar.filter((m) => kini.includes(tesModul(m.modul)))}
      kelompok={kini.map((t) => ({ judul: t, punya: (m: ModulRak) => tesModul(m.modul) === t, kosong: <TesKosong tes={t} /> }))}
      teks={(m) => `modul ${m.modul} ${m.judul} ${m.keterangan} ${status(m)}`}
      cara={[
        { id: 'sampul', label: 'Sampul', render: (x) => <div className="rak">{x.map((m) => <BukuModul key={m.modul} {...m} selesai={dibaca.includes(m.modul)} status={status(m)} />)}</div> },
        { id: 'punggung', label: 'Rak buku', render: (x) => <div className="lemari">{x.map((m) => <PunggungBuku key={m.modul} modul={m.modul} judul={m.judul} href={m.href} selesai={dibaca.includes(m.modul)} />)}</div> },
        { id: 'ringkas', label: 'Daftar ringkas', render: (x) => <div className="ringkas">{x.map((m) => <BarisRingkas key={m.modul} nomor={m.modul} judul={m.judul} keterangan={m.keterangan} href={m.href} cap={status(m)} status={dibaca.includes(m.modul) ? 'selesai' : 'baru'} />)}</div> },
      ]}
    />
    </div>
    </>
  );
}
