import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '../atoms/Button';
import { Badge } from '../atoms/Badge';
import { Ilustrasi } from '../atoms/Ilustrasi';
import { Lipat } from '../molecules/Lipat';
import { GrafikTren } from '../molecules/GrafikTren';
import ujian from '../../content/data/ujian.json';
import * as store from '../../lib/catatan';
import { perMateri, persen, susun } from '../../lib/analisis';
import { TES, type PilihanTes, type Tes } from '../../lib/tes';

// Maksimum dan ambang tiap tes dari tabel info ujian (bersumber).
const ATURAN = Object.fromEntries(ujian.tes.baris.map(([t, , maks, ambang]) => [t, { maks: Number(maks), ambang: Number(ambang) }])) as Record<Tes, { maks: number; ambang: number }>;
const MAKS = Object.fromEntries(TES.map((t) => [t, ATURAN[t].maks])) as Record<Tes, number>;
const tgl = (w: number) => new Date(w).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
/** Batas "masih lemah", sama dengan gerbang belajar 80%. */
const LEMAH = 80;

export interface ModulAnalisis { modul: string; judul: string; href?: string }

/** Analisis nilai: tren tiap tes, naik atau turun, dan materi yang masih lemah. Membaca `localStorage`; nilai tryout luar bisa dicatat sendiri. */
export function AnalisisNilai({ modul, tes }: {
  /** Untuk judul dan tautan materi di rincian. */
  modul: ModulAnalisis[];
  /** Tab tes halaman; grafik ikut menyorot tes itu. */
  tes: PilihanTes;
}) {
  const [riwayat, setRiwayat] = useState<store.Riwayat[]>([]);
  const [luar, setLuar] = useState<store.TryoutLuar[]>([]);
  const [hanyaTryout, setHanya] = useState(false);
  const [fokus, setFokus] = useState<Tes>('TWK');
  const [isiBuka, setIsiBuka] = useState(false);
  useEffect(() => {
    // Dibaca ulang saat kembali ke halaman, supaya hasil tryout baru langsung tampil.
    const muat = () => { setRiwayat(store.riwayat()); setLuar(store.tryoutLuar()); };
    muat();
    const acara = ['pageshow', 'focus', 'storage'];
    acara.forEach((a) => addEventListener(a, muat));
    return () => acara.forEach((a) => removeEventListener(a, muat));
  }, []);
  useEffect(() => { if (tes !== 'Semua') setFokus(tes); }, [tes]);

  const semua = susun(riwayat, luar, MAKS);
  const titik = hanyaTryout ? semua.filter((t) => t.tryout) : semua;
  const ringkas = TES.map((t) => {
    const x = titik.flatMap((p) => p.skor[t] ?? []);
    const kini = x.at(-1), lalu = x.at(-2);
    return { t, kini, selisih: kini && lalu ? persen(kini) - persen(lalu) : undefined };
  });
  const materi = perMateri(riwayat, fokus);

  const simpan = (baru: store.TryoutLuar[]) => { setLuar(baru); store.simpanTryoutLuar(baru); };
  const tambah = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nilai = Object.fromEntries(TES.flatMap((t) => (f.get(t) ? [[t, Number(f.get(t))]] : [])));
    if (!Object.keys(nilai).length) return;
    simpan([...luar, { waktu: +new Date(`${f.get('tanggal')}T12:00:00`), nilai }]);
    e.currentTarget.reset();
    setIsiBuka(false);
  };

  return (
    <section className="analisis" aria-labelledby="judul-analisis">
      <div className="bilah">
        <h2 id="judul-analisis">Analisis nilai</h2>
        <div className="bilah-alat">
          {semua.some((t) => t.tryout) && <Button varian="garis" aria-pressed={hanyaTryout} onClick={() => setHanya(!hanyaTryout)}>{hanyaTryout ? '✓ ' : ''}Hanya tryout</Button>}
          <Button varian="garis" aria-expanded={isiBuka} onClick={() => setIsiBuka(!isiBuka)}>Catat nilai tryout</Button>
        </div>
      </div>
      <Lipat buka={isiBuka}>
        <form className="kartu form-nilai" onSubmit={tambah}>
          <label>Tanggal<input type="date" name="tanggal" required /></label>
          {TES.map((t) => <label key={t}>{t} (0–{MAKS[t]})<input type="number" name={t} min={0} max={MAKS[t]} inputMode="numeric" /></label>)}
          <Button type="submit">Simpan</Button>
          {luar.length > 0 && (
            <ul>
              {luar.map((x, i) => (
                <li key={i}>{tgl(x.waktu)} · {Object.entries(x.nilai).map(([t, v]) => `${t} ${v}`).join(' · ')} <button type="button" aria-label={`Hapus nilai ${tgl(x.waktu)}`} onClick={() => confirm('Hapus catatan nilai ini?') && simpan(luar.filter((y) => y !== x))}>✕</button></li>
              ))}
            </ul>
          )}
        </form>
      </Lipat>

      {!titik.length ? (
        <div className="kartu tengah"><Ilustrasi nama="kosong" /><p>Belum ada nilai. Selesaikan satu latihan, atau catat nilai tryout di atas.</p></div>
      ) : (
        <div className="kartu">
          <div className="ubin">
            {ringkas.map(({ t, kini, selisih }) => (
              <button key={t} type="button" aria-pressed={fokus === t} onClick={() => setFokus(t)}>
                <span>{t}</span>
                <strong>{kini ? kini.dapat : '–'}<small>{kini ? `/${kini.maks}` : ''}</small></strong>
                <em data-arah={selisih === undefined ? undefined : Math.sign(selisih)}>
                  {selisih === undefined ? (kini ? 'baru satu data' : 'belum ada data') : selisih > 0 ? `▲ naik ${selisih} poin %` : selisih < 0 ? `▼ turun ${-selisih} poin %` : '► tetap'}
                </em>
              </button>
            ))}
          </div>
          <GrafikTren
            seri={TES.map((t) => ({ id: t, nama: t }))}
            titik={titik.map((p) => ({
              label: tgl(p.waktu), judul: p.judul,
              nilai: Object.fromEntries(TES.map((t) => [t, p.skor[t] && persen(p.skor[t])])),
              mentah: Object.fromEntries(TES.map((t) => [t, p.skor[t] && `${p.skor[t].dapat}/${p.skor[t].maks}`])),
            }))}
            fokus={fokus}
            onFokus={(t) => setFokus(t as Tes)}
            ambang={{ nilai: persen({ dapat: ATURAN[fokus].ambang, maks: ATURAN[fokus].maks }), label: `Ambang umum ${fokus}: ${ATURAN[fokus].ambang}/${ATURAN[fokus].maks} (lihat Info ujian)` }}
          />
          <h3>Materi {fokus}, terlemah dulu</h3>
          <div key={fokus} className="daftar-materi">
            {!materi.length && <p className="redup">Belum ada rincian per materi untuk {fokus}. Rincian muncul setelah latihan berikutnya.</p>}
            {materi.map((m) => {
              const info = modul.find((x) => x.modul === m.modul);
              const turun = m.lalu !== undefined && m.kini < m.lalu;
              return (
                <a key={m.modul} href={info?.href}>
                  <span>{info?.judul ?? `Modul ${m.modul}`}</span>
                  {turun ? <Badge text={`Turun ${m.lalu! - m.kini}`} nada="no" /> : m.kini < LEMAH ? <Badge text="Masih lemah" nada="warn" /> : <Badge text="Aman" nada="ok" />}
                  <b>{m.kini}%</b>
                  <span className="lintasan" aria-hidden="true"><span className="isi" style={{ width: `${m.kini}%`, display: 'block' }} /></span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
