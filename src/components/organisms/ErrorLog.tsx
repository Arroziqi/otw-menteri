import { TeksRumus } from '../atoms/TeksRumus';
import { useEffect, useState } from 'react';
import { Ilustrasi } from '../atoms/Ilustrasi';
import { Flashcard } from '../molecules/Flashcard';
import { RincianSalah } from '../molecules/RincianSalah';
import { DaftarPintar } from './DaftarPintar';
import { baca, type Salah } from '../../lib/catatan';
import cadangan from '../../content/data/cadangan.json';

/** Catatan soal yang salah sebagai kartu flip atau daftar ringkas, dengan pencarian dan tautan ke cadangan. Membaca `localStorage`. */
export function ErrorLog() {
  const [data, setData] = useState<Salah>({});
  useEffect(() => setData(baca()), []);
  const isi = Object.entries(data).map(([id, s], i) => ({ ...s, id, nomor: i + 1 }));
  if (!isi.length) return <div className="kartu tengah"><Ilustrasi nama="kosong" /><p>Belum ada kesalahan tercatat. Kerjakan satu latihan dulu.</p></div>;
  return (
    <>
      <p className="baris antara"><span>{isi.length} soal untuk diulang</span><a className="btn btn-garis" href={`${import.meta.env.BASE_URL.replace(/\/$/, '')}/cadangan/`}>{cadangan.judul}</a></p>
      <DaftarPintar
        kunci="salah"
        nama="soal"
        isi={isi}
        teks={(s) => `${s.id} ${s.soal} ${s.benar} ${s.alasan}`}
        cara={[
          { id: 'kartu', label: 'Kartu', render: (x) => <div className="kisi kisi-balik">{x.map((s) => <Flashcard key={s.id} nomor={s.nomor} depan={<TeksRumus teks={s.soal} />} belakang={<><strong><TeksRumus teks={s.benar} /></strong><br /><TeksRumus teks={s.alasan} /><small>Jawabanmu: <TeksRumus teks={s.pilih} /></small></>} />)}</div> },
          { id: 'ringkas', label: 'Daftar ringkas', render: (x) => <div>{x.map((s) => <RincianSalah key={s.id} nomor={s.nomor} soal={s.soal} benar={s.benar} alasan={s.alasan} pilih={s.pilih} />)}</div> },
        ]}
      />
    </>
  );
}
