import { useEffect, useRef, useState } from 'react';
import { PilihTes } from '../molecules/PilihTes';
import { TesKosong } from '../molecules/TesKosong';
import { TES, useTes, type Tes } from '../../lib/tes';
import { ganti } from '../../lib/gerak';
import { LembarSoal } from '../molecules/LembarSoal';
import { BarisRingkas } from '../molecules/BarisRingkas';
import { Gulungan } from '../molecules/Gulungan';
import { DaftarPintar } from './DaftarPintar';
import * as store from '../../lib/catatan';

export interface Paket { id: string; judul: string; soal: number; menit: number; href: string;
  /** Tanpa nilai: campuran beberapa tes, tampil di semua tab. */
  tes?: Tes }
type Status = Pick<Parameters<typeof LembarSoal>[0], 'status' | 'cap'>;

/** Semua paket latihan: lembar di papan, gulungan, atau ringkas, dengan stempel dari riwayat di `localStorage`. */
export function DaftarLatihan({ daftar }: {
  /** Paket soal yang ditampilkan. */
  daftar: Paket[];
}) {
  const [tes, setTes] = useTes();
  const badan = useRef<HTMLDivElement>(null);
  const kini = tes === 'Semua' ? TES : [tes];
  const [status, setStatus] = useState<Record<string, Status>>({});
  useEffect(() => {
    const riwayat = store.riwayat();
    setStatus(Object.fromEntries(daftar.map(({ id }): [string, Status] => {
      if ((store.sesi(id)?.akhir ?? 0) > Date.now()) return [id, { status: 'berjalan', cap: 'Sedang dikerjakan' }];
      const akhir = riwayat.filter((r) => r.id === id).pop();
      if (!akhir) return [id, {}];
      const skor = Object.values(akhir.skor);
      const jumlah = (k: 'dapat' | 'maks') => skor.reduce((n, s) => n + s[k], 0);
      return [id, { status: 'selesai', cap: `Skor ${jumlah('dapat')}/${jumlah('maks')}` }];
    })));
  }, [daftar]);
  const isi = daftar.map((p) => {
    const nomor = p.id.slice(0, 2);
    return { ...p, nomor, label: nomor === '00' ? 'Semua tes' : `Modul ${nomor}`, nama: p.judul.replace(/^Modul \d+ · /, ''), keterangan: `${p.soal} soal · ${p.menit} menit`, cap: 'Belum dicoba', ...status[p.id] };
  });
  const baris = (x: typeof isi) => x.map((p) => <BarisRingkas key={p.id} nomor={p.nomor} judul={p.nama} keterangan={p.keterangan} href={p.href} cap={p.cap} status={p.status} />);
  return (
    <>
    <PilihTes nilai={tes} onPilih={(t, arah) => ganti(badan.current, () => setTes(t), arah)} />
    <div ref={badan}>
    <DaftarPintar
      kunci="latihan"
      nama="paket"
      judul={<h1>Latihan</h1>}
      isi={isi.filter((p) => !p.tes || kini.includes(p.tes))}
      kelompok={[
        { judul: 'Campuran', punya: (p: (typeof isi)[number]) => !p.tes },
        ...kini.map((t) => ({ judul: t, punya: (p: (typeof isi)[number]) => p.tes === t, kosong: <TesKosong tes={t} /> })),
      ]}
      teks={(p) => `${p.label} ${p.nama} ${p.cap}`}
      cara={[
        { id: 'papan', label: 'Papan ujian', render: (x) => <div className="meja-latihan">{x.map((p) => <LembarSoal key={p.id} href={p.href} label={p.label} judul={p.nama} keterangan={p.keterangan} status={p.status} cap={p.cap} />)}</div> },
        { id: 'gulungan', label: 'Gulungan kertas', render: (x) => <Gulungan>{baris(x)}</Gulungan> },
        { id: 'ringkas', label: 'Daftar ringkas', render: (x) => <div className="ringkas">{baris(x)}</div> },
      ]}
    />
    </div>
    </>
  );
}
