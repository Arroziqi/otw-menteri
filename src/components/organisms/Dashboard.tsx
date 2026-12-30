import { useEffect, useRef, useState } from 'react';
import { PilihTes } from '../molecules/PilihTes';
import { Ilustrasi } from '../atoms/Ilustrasi';
import { AnalisisNilai } from './AnalisisNilai';
import { tesModul, useTes } from '../../lib/tes';
import { ganti } from '../../lib/gerak';
import { ProgressBar } from '../atoms/Progress';
import { Angka } from '../atoms/Angka';
import { BarisRingkas } from '../molecules/BarisRingkas';
import { Gulungan } from '../molecules/Gulungan';
import { RakMateri } from './RakMateri';
import { DaftarPintar } from './DaftarPintar';
import { Menara } from './menara/Menara';
import * as store from '../../lib/catatan';

export interface ModulRingkas {
  modul: string;
  judul: string;
  /** Kosong bila materinya belum ada. */
  href?: string;
}
interface Props {
  /** Tanggal mulai SKD, `YYYY-MM-DD`, untuk hitung mundur. */
  mulai: string;
  modul: ModulRingkas[];
}
/** Beranda: tab tes, hitung mundur, menara modul, analisis nilai, daftar modul, dan riwayat latihan. */
export function Dashboard({ mulai, modul }: Props) {
  const [data, setData] = useState({ hari: 0, dibaca: [] as string[], riwayat: [] as store.Riwayat[], salah: 0 });
  useEffect(() => {
    const hari = Math.max(0, Math.ceil((+new Date(`${mulai}T00:00:00+07:00`) - Date.now()) / 864e5));
    setData({ hari, dibaca: store.dibaca(), riwayat: store.riwayat(), salah: Object.keys(store.baca()).length });
  }, [mulai]);
  const [tes, setTes] = useTes();
  const badan = useRef<HTMLDivElement>(null);
  const dipilih = modul.filter((m) => tes === 'Semua' || tesModul(m.modul) === tes);
  const sudah = dipilih.filter((m) => data.dibaca.includes(m.modul)).length;
  // Menara hanya memuat satu tes; di tab Semua dipakai TWK, prioritas belajar.
  const tingkat = modul.filter((m) => tesModul(m.modul) === (tes === 'Semua' ? 'TWK' : tes));
  const siap = dipilih.filter((m) => m.href).length;
  const baris = (r: store.Riwayat) => <BarisRingkas key={r.waktu} nomor={new Date(r.waktu).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} judul={r.judul} keterangan={Object.entries(r.skor).map(([t, k]) => `${t} ${k.dapat}/${k.maks}`).join(' · ')} href={`${import.meta.env.BASE_URL.replace(/\/$/, '')}/latihan/${r.id}/`} />;
  return (
    <>
      <PilihTes nilai={tes} onPilih={(t, arah) => ganti(badan.current, () => setTes(t), arah)} />
      <div ref={badan}>
      <div className="hero">
        <div>
          <h1 className="redup">Menuju SKD CPNS</h1>
          <div className="angka-besar">{data.hari ? <Angka nilai={data.hari} /> : '–'}</div>
          <p>hari lagi</p>
          <div className="baris redup"><span>{sudah} dari {dipilih.length} modul selesai dibaca</span><span>{data.salah} soal perlu diulang</span></div>
          <ProgressBar nilai={sudah} maks={Math.max(1, dipilih.length)} label="Modul selesai dibaca" />
        </div>
        {tingkat.length
          ? <Menara key={tingkat[0].modul} anak={tingkat.map((m) => ({ ...m, selesai: data.dibaca.includes(m.modul) }))} />
          : <div className="tengah"><Ilustrasi nama="kosong" /></div>}
      </div>
      <AnalisisNilai tes={tes} modul={modul} />
      <RakMateri kunci="beranda" tes={tes} judul={<h2>Modul <span className="redup">({siap} tersedia)</span></h2>} daftar={modul.map((m) => ({ ...m, keterangan: tesModul(m.modul) }))} />
      {data.riwayat.length > 0 && (
        <DaftarPintar
          kunci="riwayat"
          nama="riwayat"
          judul={<h2>Riwayat latihan</h2>}
          isi={[...data.riwayat].reverse()}
          teks={(r) => r.judul}
          cara={[
            { id: 'ringkas', label: 'Daftar ringkas', render: (x) => <div className="ringkas riwayat">{x.map(baris)}</div> },
            { id: 'gulungan', label: 'Gulungan kertas', render: (x) => <Gulungan>{x.map(baris)}</Gulungan> },
          ]}
        />
      )}
      </div>
    </>
  );
}
