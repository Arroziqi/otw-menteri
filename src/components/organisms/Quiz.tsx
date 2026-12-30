import { useEffect, useState } from 'react';
import { Ilustrasi } from '../atoms/Ilustrasi';
import { Button } from '../atoms/Button';
import { ProgressBar } from '../atoms/Progress';
import { NumberGrid } from '../molecules/NumberGrid';
import { QuestionCard } from './QuestionCard';
import { ResultSummary } from './ResultSummary';
import * as store from '../../lib/catatan';
import { poin, perModul, rekap, terbaik } from '../../lib/nilai';
import { Lipat } from '../molecules/Lipat';
import { HURUF, type Huruf, type SetSoal } from '../../lib/types';

/** Latihan gaya CAT: timer, navigasi, ragu-ragu, lanjutkan sesi, dan pembahasan. */
export function Quiz({ id, set }: {
  /** Kunci sesi dan riwayat. */
  id: string;
  /** Judul, durasi, dan daftar soal. */
  set: SetSoal;
}) {
  const [akhir, setAkhir] = useState<number>();
  const [sisa, setSisa] = useState(set.menit * 60);
  const [jawab, setJawab] = useState<Record<number, Huruf>>({});
  const [ragu, setRagu] = useState<number[]>([]);
  const [no, setNo] = useState(0);
  const [selesai, setSelesai] = useState(false);
  const [konfirmasi, setKonfirmasi] = useState(false);
  const [lama, setLama] = useState<store.Sesi | null>(null);
  const jumlah = set.soal.length;
  const terisi = Object.keys(jawab).length;

  useEffect(() => {
    const s = store.sesi(id);
    if (s && s.akhir > Date.now()) setLama(s);
  }, [id]);

  useEffect(() => {
    if (!akhir || selesai) return;
    store.simpanSesi(id, { akhir, jawab, ragu });
    const hitung = () => {
      const d = Math.max(0, Math.round((akhir - Date.now()) / 1000));
      setSisa(d);
      if (d === 0) tutup();
    };
    hitung();
    const t = setInterval(hitung, 500);
    return () => clearInterval(t);
  }, [akhir, selesai, jawab, ragu]);

  const pindah = (i: number) => setNo(Math.min(jumlah - 1, Math.max(0, i)));
  const pilih = (h: Huruf) => !selesai && setJawab((j) => ({ ...j, [no]: h }));
  const tandai = () => setRagu((r) => (r.includes(no) ? r.filter((x) => x !== no) : [...r, no]));

  useEffect(() => {
    if (!akhir) return;
    const tekan = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const h = e.key.toUpperCase() as Huruf;
      if (HURUF.includes(h)) pilih(h);
      else if (e.key === 'ArrowRight') pindah(no + 1);
      else if (e.key === 'ArrowLeft') pindah(no - 1);
    };
    window.addEventListener('keydown', tekan);
    return () => window.removeEventListener('keydown', tekan);
  }, [akhir, no, selesai]);

  function tutup() {
    setSelesai(true);
    setKonfirmasi(false);
    setNo(0);
    window.scrollTo(0, 0);
    // Tes yang tidak dijawab sama sekali tidak dicatat: nilainya nol semua dan memenuhi daftar ulang.
    if (!Object.keys(jawab).length) return store.simpanSesi(id);
    const salah = store.baca();
    set.soal.forEach((s, i) => {
      const key = `${set.judul}#${s.id}`;
      const benar = terbaik(s);
      if (poin(s, jawab[i]) < 5) salah[key] = { soal: s.soal, pilih: jawab[i] ? s.opsi[jawab[i]] : '(kosong)', benar: s.opsi[benar], alasan: s.alasan[benar] };
      else delete salah[key];
    });
    store.simpan(salah);
    store.tambahRiwayat({ id, judul: set.judul, waktu: Date.now(), skor: rekap(set.soal, jawab), rinci: perModul(set.soal, jawab) });
    store.simpanSesi(id);
  }

  const mulai = (s?: store.Sesi) => {
    setJawab(s?.jawab ?? {});
    setRagu(s?.ragu ?? []);
    setAkhir(s?.akhir ?? Date.now() + set.menit * 60_000);
  };

  if (!akhir)
    return (
      <div className="kartu tengah">
        <Ilustrasi nama="buku" />
        <p><strong>{jumlah} soal</strong> · {set.menit} menit · tombol A–E dan panah bisa dipakai</p>
        <div className="baris" style={{ justifyContent: 'center' }}>
          {lama && <Button onClick={() => mulai(lama)}>Lanjutkan sesi tadi</Button>}
          <Button varian={lama ? 'garis' : 'utama'} onClick={() => mulai()}>{lama ? 'Mulai ulang' : 'Mulai'}</Button>
        </div>
      </div>
    );

  const soal = set.soal[no];
  const kotak = set.soal.map((s, i) => {
    if (selesai) return poin(s, jawab[i]) === 5 ? { kelas: 'benar', label: 'tepat' } : { kelas: 'keliru', label: 'belum tepat' };
    if (ragu.includes(i)) return { kelas: 'ragu', label: 'ragu-ragu' };
    return jawab[i] ? { kelas: 'terisi', label: 'terisi' } : { kelas: '', label: 'kosong' };
  });

  return (
    <>
      {selesai ? (
        <ResultSummary soal={set.soal} jawab={jawab} />
      ) : (
        <div className="kartu">
          <div className="baris antara">
            <span>{terisi}/{jumlah} terisi</span>
            <strong className={sisa < 60 ? 'no' : ''} role="timer">{Math.floor(sisa / 60)}:{String(sisa % 60).padStart(2, '0')}</strong>
          </div>
          <ProgressBar nilai={terisi} maks={jumlah} label="Soal terisi" />
        </div>
      )}
      <QuestionCard key={no} nomor={no + 1} soal={soal} pilih={jawab[no]} selesai={selesai} onPilih={pilih} />
      <div className="baris antara kartu">
        <Button varian="garis" disabled={no === 0} onClick={() => pindah(no - 1)}>Sebelumnya</Button>
        {!selesai && <Button varian="garis" aria-pressed={ragu.includes(no)} onClick={tandai}>{ragu.includes(no) ? 'Batal ragu' : 'Ragu-ragu'}</Button>}
        <Button disabled={no === jumlah - 1} onClick={() => pindah(no + 1)}>Berikutnya</Button>
      </div>
      <div className="kartu">
        <NumberGrid kotak={kotak} aktif={no} onPilih={pindah} />
        {!selesai && (
          <>
            <Lipat buka={konfirmasi}>
              <div className="baris antara">
                <p>Masih {jumlah - terisi} kosong, {ragu.length} ragu. Selesaikan sekarang?</p>
                <div className="baris"><Button varian="garis" onClick={() => setKonfirmasi(false)}>Kembali</Button><Button onClick={tutup}>Ya, selesai</Button></div>
              </div>
            </Lipat>
            <Lipat buka={!konfirmasi}><p className="tengah"><Button varian="garis" onClick={() => setKonfirmasi(true)}>Akhiri tes</Button></p></Lipat>
          </>
        )}
        {selesai && <p className="tengah"><Button onClick={() => location.reload()}>Ulangi</Button></p>}
      </div>
    </>
  );
}
