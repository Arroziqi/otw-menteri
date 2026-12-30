import { useEffect, useState, type ChangeEvent } from 'react';
import { Button } from '../atoms/Button';
import { BATAS_UKURAN, buatCadangan, periksa, pulihkan, type Cadangan as Berkas, type Data } from '../../lib/cadangan';
import teks from '../../content/data/cadangan.json';

const hitung = (data: Data, kunci: string) => Object.keys(JSON.parse(data[kunci] ?? '{}')).length;

/** Ekspor dan impor semua data belajar. Impor divalidasi dan minta konfirmasi sebelum menimpa. Membaca dan menulis `localStorage`. */
export function Cadangan() {
  const [diblokir, setDiblokir] = useState(false);
  const [calon, setCalon] = useState<Berkas | null>(null);
  const [pesan, setPesan] = useState<{ teks: string; galat?: boolean } | null>(null);
  useEffect(() => { try { void localStorage.length; } catch { setDiblokir(true); } }, []);

  const unduh = () => {
    const c = buatCadangan(localStorage);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }));
    a.download = `otw-menteri-cadangan-${c.dibuat.slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const pilih = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const berkas = input.files?.[0];
    input.value = '';
    if (!berkas) return;
    setCalon(null); setPesan(null);
    const h = periksa(berkas.size > BATAS_UKURAN ? ' '.repeat(BATAS_UKURAN + 1) : await berkas.text());
    if (h.ok) setCalon(h.cadangan);
    else setPesan({ galat: true, teks: [teks.galat[h.galat], h.kunci].filter(Boolean).join(' ') });
  };
  const timpa = () => {
    try {
      pulihkan(localStorage, calon!.data);
      const tema = calon!.data.tema;
      if (tema) document.documentElement.dataset.theme = tema;
      setPesan({ teks: teks.berhasil });
    } catch { setPesan({ galat: true, teks: teks.gagalSimpan }); }
    setCalon(null);
  };

  if (diblokir) return <p className="kartu" role="alert">{teks.diblokir}</p>;
  return (
    <>
      <p className="kartu">{teks.penjelasan}</p>
      <section className="kartu">
        <h2>{teks.eksporJudul}</h2>
        <p>{teks.eksporTeks}</p>
        <Button onClick={unduh}>{teks.eksporTombol}</Button>
      </section>
      <section className="kartu">
        <h2>{teks.imporJudul}</h2>
        <p>{teks.imporTeks}</p>
        <label className="pilih-berkas">{teks.imporPilih}<input type="file" accept=".json,application/json" onChange={pilih} /></label>
        {calon && (
          <div role="alertdialog" aria-labelledby="timpa-judul" className="konfirmasi">
            <h3 id="timpa-judul">{teks.konfirmasiJudul}</h3>
            <p>{teks.dibuat} {new Date(calon.dibuat).toLocaleString('id-ID')}: {hitung(calon.data, 'riwayat')} {teks.ringkasan.riwayat}, {hitung(calon.data, 'catatan-salah')} {teks.ringkasan.salah}, {hitung(calon.data, 'tryout-luar')} {teks.ringkasan.tryout}.</p>
            <p>{teks.konfirmasiTeks}</p>
            <p className="baris"><Button varian="aksen" onClick={timpa}>{teks.timpa}</Button><Button varian="garis" onClick={() => setCalon(null)}>{teks.batal}</Button></p>
          </div>
        )}
        {pesan && <p role={pesan.galat ? 'alert' : 'status'}><strong>{pesan.teks}</strong></p>}
      </section>
    </>
  );
}
