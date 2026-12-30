import { useEffect, useRef, useState } from 'react';
import { ganti } from '../../lib/gerak';
import { Button } from '../atoms/Button';
import { Flashcard } from '../molecules/Flashcard';
import { dibaca, tandaiDibaca } from '../../lib/catatan';

interface Props {
  /** Nomor modul untuk tanda selesai dibaca. */
  modul: string;
  /** Kalimat ringkasan yang dijadikan kartu ingatan. */
  kartu: string[];
}
/** Kartu ingatan di akhir materi dan tombol tandai selesai. */
export function StudyTools({ modul, kartu }: Props) {
  const [sudah, setSudah] = useState(false);
  const [i, setI] = useState(0);
  const wadah = useRef<HTMLDivElement>(null);
  const pindah = (n: 1 | -1) => ganti(wadah.current, () => setI((x) => (x + n + kartu.length) % kartu.length), n);
  useEffect(() => setSudah(dibaca().includes(modul)), [modul]);
  return (
    <>
      <h2>Kartu ingatan</h2>
      <div className="satu-kartu" ref={wadah}><Flashcard key={i} nomor={i + 1} depan={samarkan(kartu[i])} belakang={kartu[i]} /></div>
      <div className="baris antara">
        <Button varian="garis" onClick={() => pindah(-1)}>Sebelumnya</Button>
        <span className="redup">{i + 1}/{kartu.length}</span>
        <Button varian="garis" onClick={() => pindah(1)}>Berikutnya</Button>
      </div>
      <p className="tengah">
        <Button onClick={() => { tandaiDibaca(modul, !sudah); setSudah(!sudah); }}>{sudah ? 'Selesai dibaca ✓' : 'Tandai selesai dibaca'}</Button>
      </p>
    </>
  );
}
// Menutup angka dan nama (huruf kapital di tengah kalimat) supaya jadi soal ingatan.
export const samarkan = (t: string) => t.replace(/\d+|(?<=\S )\p{Lu}\p{L}+/gu, '_____');
