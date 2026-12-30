import { useEffect, useRef, useState } from 'react';
import { Button } from '../atoms/Button';
import { JalurBaca } from '../molecules/JalurBaca';
import { DaftarPintar } from './DaftarPintar';
import { buku, simpanBuku, simpanTampilan, tampilan, type Buku, type Stabilo, type Tampilan, type WarnaStabilo } from '../../lib/catatan';
import { buatJangkar, cariPosisi } from '../../lib/stabilo';

const WARNA: WarnaStabilo[] = ['kuning', 'oranye', 'ungu'];
interface Bab { id: string; judul: string }
type Pilihan = { x: number; y: number; bagian: string; awal: number; akhir: number; kena: number[] };

const bagianDom = () => [...document.querySelectorAll<HTMLElement>('.halaman-buku section[data-judul]')];
const cariBagian = (judul: string) => bagianDom().find((s) => s.dataset.judul === judul);

function rentang(el: Node, awal: number, akhir: number) {
  const r = document.createRange();
  const jalan = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let lewat = 0, mulai = false;
  for (let n = jalan.nextNode(); n; n = jalan.nextNode()) {
    const panjang = n.textContent!.length;
    if (!mulai && awal < lewat + panjang) { r.setStart(n, awal - lewat); mulai = true; }
    if (mulai && akhir <= lewat + panjang) { r.setEnd(n, akhir - lewat); return r; }
    lewat += panjang;
  }
  return null;
}

/** Alat baca: daftar isi (peta atau ringkas, bisa dicari) dengan progres, penanda halaman, stabilo, dan pengaturan tampilan. Membaca `.halaman-buku section[data-judul]`. */
export function AlatBuku({ modul }: {
  /** Kunci penyimpanan stabilo dan penanda. */
  modul: string;
}) {
  const [bab, setBab] = useState<Bab[]>([]);
  const [data, setData] = useState<Buku>({ stabilo: [], tanda: [], dibaca: [] });
  const [gaya, setGaya] = useState<Tampilan>({ ukuran: 1, serif: true, krem: false });
  const [aktif, setAktif] = useState('');
  const [maju, setMaju] = useState<Record<string, number>>({});
  const [buka, setBuka] = useState(false);
  const [pilih, setPilih] = useState<Pilihan>();
  const [lanjut, setLanjut] = useState<string>();
  const [bisaStabilo, setBisaStabilo] = useState(true);
  const muat = useRef(false);
  const rentangStabilo = useRef(new Map<number, Range>());

  useEffect(() => {
    const d = buku(modul);
    setData(d);
    setGaya(tampilan());
    setBab(bagianDom().map((s) => ({ id: s.id, judul: s.dataset.judul! })));
    setLanjut(d.posisi);
    setBisaStabilo('highlights' in CSS);
    muat.current = true;
  }, [modul]);

  useEffect(() => { if (muat.current) simpanBuku(modul, data); }, [modul, data]);

  // Progres per bagian dan posisi baca.
  useEffect(() => {
    let bingkai = 0;
    const hitung = () => {
      bingkai = 0;
      const garis = innerHeight * 0.75;
      const m: Record<string, number> = {};
      let kini = '';
      for (const s of bagianDom()) {
        const r = s.getBoundingClientRect();
        m[s.dataset.judul!] = Math.min(1, Math.max(0, (garis - r.top) / r.height));
        if (r.top < innerHeight * 0.4) kini = s.dataset.judul!;
      }
      setMaju(m);
      setAktif(kini);
      const tuntas = Object.keys(m).filter((k) => m[k] >= 0.98);
      setData((d) => {
        const baru = tuntas.filter((k) => !d.dibaca.includes(k));
        const posisi = scrollY > 300 && kini ? kini : d.posisi;
        return baru.length || posisi !== d.posisi ? { ...d, dibaca: [...d.dibaca, ...baru], posisi } : d;
      });
    };
    const jadwal = () => { bingkai ||= requestAnimationFrame(hitung); };
    addEventListener('scroll', jadwal, { passive: true });
    addEventListener('resize', jadwal);
    return () => { removeEventListener('scroll', jadwal); removeEventListener('resize', jadwal); cancelAnimationFrame(bingkai); };
  }, []);

  useEffect(() => {
    const d = document.documentElement;
    d.style.setProperty('--baca-ukuran', String(gaya.ukuran));
    d.toggleAttribute('data-baca-sans', !gaya.serif);
    d.toggleAttribute('data-baca-krem', gaya.krem);
    if (muat.current) simpanTampilan(gaya);
  }, [gaya]);

  // Pita penanda di tiap bagian.
  const tanda = (judul: string) => setData((d) => ({ ...d, tanda: d.tanda.includes(judul) ? d.tanda.filter((x) => x !== judul) : [...d.tanda, judul] }));
  useEffect(() => {
    const tombol = bagianDom().map((s) => {
      const b = document.createElement('button');
      const ada = data.tanda.includes(s.dataset.judul!);
      b.type = 'button';
      b.className = 'pita';
      b.setAttribute('aria-pressed', String(ada));
      b.setAttribute('aria-label', `${ada ? 'Hapus penanda' : 'Tandai'}: ${s.dataset.judul}`);
      b.onclick = () => tanda(s.dataset.judul!);
      s.prepend(b);
      return b;
    });
    return () => tombol.forEach((b) => b.remove());
  }, [data.tanda, bab]);

  // Stabilo digambar dengan CSS Custom Highlight, tanpa mengubah DOM materi.
  useEffect(() => {
    if (!('highlights' in CSS)) return;
    rentangStabilo.current.clear();
    const per: Record<string, Range[]> = {};
    for (const s of data.stabilo) {
      const el = cariBagian(s.bagian);
      const i = el ? cariPosisi(el.textContent!, s) : -1;
      const r = i < 0 ? null : rentang(el!, i, i + s.kutipan.length);
      if (!r) continue;
      (per[s.warna] ??= []).push(r);
      rentangStabilo.current.set(s.id, r);
    }
    for (const w of WARNA) CSS.highlights.set(`stabilo-${w}`, new Highlight(...(per[w] ?? [])));
    return () => WARNA.forEach((w) => CSS.highlights.delete(`stabilo-${w}`));
  }, [data.stabilo, bab]);

  // Palet muncul saat teks dipilih atau stabilo diketuk.
  useEffect(() => {
    let jeda = 0;
    const periksa = () => {
      const sel = getSelection();
      if (!sel?.rangeCount || sel.isCollapsed) return setPilih((p) => (p?.kena.length ? p : undefined));
      const r = sel.getRangeAt(0);
      const el = (r.startContainer.parentElement as Element | null)?.closest<HTMLElement>('.halaman-buku section[data-judul]');
      if (!el) return setPilih(undefined);
      const depan = document.createRange();
      depan.selectNodeContents(el);
      depan.setEnd(r.startContainer, r.startOffset);
      const awal = depan.toString().length;
      const akhir = Math.min(el.textContent!.length, awal + r.toString().length);
      const kotak = r.getBoundingClientRect();
      const kena = [...rentangStabilo.current].filter(([, x]) => r.compareBoundaryPoints(Range.END_TO_START, x) < 0 && r.compareBoundaryPoints(Range.START_TO_END, x) > 0).map(([id]) => id);
      setPilih({ x: kotak.left + kotak.width / 2, y: kotak.bottom, bagian: el.dataset.judul!, awal, akhir, kena });
    };
    const ubah = () => { clearTimeout(jeda); jeda = window.setTimeout(periksa, 200); };
    const ketuk = (e: MouseEvent) => {
      if ((e.target as Element).closest('.palet') || !getSelection()?.isCollapsed) return;
      const kena = [...rentangStabilo.current].filter(([, r]) => [...r.getClientRects()].some((k) => e.clientX >= k.left && e.clientX <= k.right && e.clientY >= k.top && e.clientY <= k.bottom)).map(([id]) => id);
      setPilih(kena.length ? { x: e.clientX, y: e.clientY + 8, bagian: '', awal: 0, akhir: 0, kena } : undefined);
    };
    const tutup = () => setPilih(undefined);
    document.addEventListener('selectionchange', ubah);
    document.addEventListener('click', ketuk);
    addEventListener('scroll', tutup, { passive: true });
    return () => { clearTimeout(jeda); document.removeEventListener('selectionchange', ubah); document.removeEventListener('click', ketuk); removeEventListener('scroll', tutup); };
  }, []);

  const beres = () => { getSelection()?.removeAllRanges(); setPilih(undefined); };
  const stabilo = (warna: WarnaStabilo) => {
    const el = cariBagian(pilih!.bagian)!;
    const baru: Stabilo = { id: Date.now(), bagian: pilih!.bagian, warna, ...buatJangkar(el.textContent!, pilih!.awal, pilih!.akhir) };
    setData((d) => ({ ...d, stabilo: [...d.stabilo.filter((s) => !pilih!.kena.includes(s.id)), baru] }));
    beres();
  };
  const hapus = (ids: number[]) => { setData((d) => ({ ...d, stabilo: d.stabilo.filter((s) => !ids.includes(s.id)) })); beres(); };
  const ke = (judul: string, id?: number) => {
    setBuka(false);
    const r = id ? rentangStabilo.current.get(id) : undefined;
    if (r) scrollTo({ top: scrollY + r.getBoundingClientRect().top - innerHeight / 3, behavior: 'smooth' });
    else cariBagian(judul)?.scrollIntoView({ behavior: 'smooth' });
  };

  const persen = bab.length ? Math.round((100 * bab.filter((b) => data.dibaca.includes(b.judul)).length) / bab.length) : 0;
  return (
    <>
      <div className="baca-progres" style={{ width: `${persen}%` }} />
      <button type="button" className="btn btn-aksen laci-tombol" aria-expanded={buka} onClick={() => setBuka(!buka)}>{buka ? 'Tutup' : `Daftar isi · ${persen}%`}</button>
      <aside className="laci" data-buka={buka || undefined} aria-label="Alat baca">
        <p className="baris antara"><strong>Daftar isi</strong><span className="redup">{persen}% terbaca</span></p>
        {lanjut && lanjut !== aktif && <p><Button varian="garis" onClick={() => { ke(lanjut); setLanjut(undefined); }}>Lanjutkan: {lanjut}</Button></p>}
        <DaftarPintar
          kunci="daftar-isi"
          nama="bagian"
          isi={bab.map((x, i) => ({ ...x, nomor: i + 1, selesai: data.dibaca.includes(x.judul), tanda: data.tanda.includes(x.judul), aktif: aktif === x.judul, maju: maju[x.judul] ?? 0 }))}
          teks={(x) => x.judul}
          cara={[
            { id: 'peta', label: 'Peta perjalanan', render: (x) => <JalurBaca pos={x} onPilih={() => setBuka(false)} /> },
            { id: 'ringkas', label: 'Daftar ringkas', render: (x) => (
              <ol className="isi-buku">
                {x.map((p) => (
                  <li key={p.id} data-aktif={p.aktif || undefined}>
                    <a href={`#${p.id}`} aria-current={p.aktif ? 'location' : undefined} onClick={() => setBuka(false)}>
                      <span>{p.selesai && <i className="centang" aria-label="sudah dibaca">✓ </i>}{p.tanda && <i className="tanda" aria-label="ditandai">🔖 </i>}{p.judul}</span>
                      <span className="garis-maju" style={{ width: `${(p.selesai ? 1 : p.maju) * 100}%` }} />
                    </a>
                  </li>
                ))}
              </ol>
            ) },
          ]}
        />
        <details open={data.stabilo.length > 0 || undefined}>
          <summary>Stabilo ({data.stabilo.length})</summary>
          {!bisaStabilo && <p className="redup">Peramban ini belum bisa menampilkan stabilo.</p>}
          {bisaStabilo && !data.stabilo.length && <p className="redup">Pilih teks di halaman, lalu pilih warna.</p>}
          {data.stabilo.map((s) => {
            const el = cariBagian(s.bagian);
            const ada = el && cariPosisi(el.textContent!, s) >= 0;
            return (
              <div key={s.id} className="kutipan" data-warna={s.warna}>
                <button type="button" onClick={() => ke(s.bagian, s.id)}>{s.kutipan}{!ada && <small> (teks materi sudah berubah)</small>}</button>
                <button type="button" aria-label="Hapus stabilo" onClick={() => hapus([s.id])}>✕</button>
              </div>
            );
          })}
        </details>
        <details>
          <summary>Tampilan</summary>
          <div className="baris">
            <Button varian="garis" aria-label="Perkecil huruf" onClick={() => setGaya({ ...gaya, ukuran: Math.max(0.9, +(gaya.ukuran - 0.1).toFixed(1)) })}>A−</Button>
            <Button varian="garis" aria-label="Perbesar huruf" onClick={() => setGaya({ ...gaya, ukuran: Math.min(1.4, +(gaya.ukuran + 0.1).toFixed(1)) })}>A+</Button>
            <Button varian="garis" aria-pressed={gaya.serif} onClick={() => setGaya({ ...gaya, serif: !gaya.serif })}>Huruf buku</Button>
            <Button varian="garis" aria-pressed={gaya.krem} onClick={() => setGaya({ ...gaya, krem: !gaya.krem })}>Kertas krem</Button>
          </div>
        </details>
      </aside>
      {pilih && bisaStabilo && (
        <div className="palet" role="toolbar" aria-label="Stabilo" style={{ left: Math.min(innerWidth - 110, Math.max(110, pilih.x)), top: Math.min(innerHeight - 60, pilih.y + 10) }} onPointerDown={(e) => e.preventDefault()}>
          {pilih.akhir > pilih.awal && WARNA.map((w) => <button key={w} type="button" data-warna={w} aria-label={`Stabilo ${w}`} onClick={() => stabilo(w)} />)}
          {pilih.kena.length > 0 && <Button varian="garis" onClick={() => hapus(pilih.kena)}>Hapus stabilo</Button>}
        </div>
      )}
    </>
  );
}
