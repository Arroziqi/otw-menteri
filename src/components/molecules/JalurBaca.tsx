import { useEffect, useRef, useState } from 'react';

export interface Pos {
  id: string;
  /** Urutan asli bagian, mulai dari 1. */
  nomor: number;
  judul: string;
  /** Bagian yang sudah tergulir, 0 sampai 1. */
  maju: number;
  selesai: boolean;
  tanda: boolean;
  aktif: boolean;
}
// Geseran mendatar tiap pos supaya jalurnya berkelok.
const GESER = [0, 12, 20, 12];
const tengah = (i: number) => 14 + GESER[i % GESER.length];

/** Daftar isi sebagai peta perjalanan: pos bernomor di jalur berkelok, posisi kini berdenyut, ujungnya bendera. */
export function JalurBaca({ pos, onPilih }: {
  pos: Pos[];
  /** Dipanggil saat satu pos diketuk; tautan jangkar tetap jalan. */
  onPilih?: () => void;
}) {
  const daftar = useRef<HTMLOListElement>(null);
  const aktif = pos.find((p) => p.aktif)?.id;
  // Satu cincin penanda yang meluncur dari pos ke pos, tanpa mengubah tinggi baris.
  const [cincin, setCincin] = useState<{ top: number; left: number }>();
  const urutan = pos.map((p) => p.id).join();
  useEffect(() => {
    const ol = daftar.current!;
    const ukur = () => {
      const b = ol.querySelector<HTMLElement>('li[data-aktif] .jalur-pos');
      setCincin(b ? { top: b.closest('li')!.offsetTop + b.offsetTop, left: b.offsetLeft } : undefined);
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(ol);
    return () => ro.disconnect();
  }, [aktif, urutan]);
  // Peta ikut bergulir ke posisi kini, tanpa menggulir halaman.
  useEffect(() => {
    const el = daftar.current?.querySelector<HTMLElement>('[data-aktif]');
    const laci = el?.closest<HTMLElement>('.laci');
    if (!el || !laci) return;
    // Hanya menggulir bila pos keluar dari bagian tengah laci, dan meluncur, tidak melompat.
    const d = el.getBoundingClientRect().top - laci.getBoundingClientRect().top - laci.clientHeight / 2;
    const halus = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (Math.abs(d) > laci.clientHeight * 0.3) laci.scrollBy({ top: d, behavior: halus ? 'smooth' : 'auto' });
  }, [aktif]);
  return (
    <ol className="jalur" ref={daftar}>
      {pos.map((p, i) => (
        <li key={p.id} data-selesai={p.selesai || undefined} data-aktif={p.aktif || undefined}>
          <svg className="jalur-ruas" viewBox="0 0 48 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={`M${tengah(i)} 0C${tengah(i)} 55 ${tengah(i + 1)} 45 ${tengah(i + 1)} 100`} />
          </svg>
          <a href={`#${p.id}`} aria-current={p.aktif ? 'location' : undefined} onClick={onPilih}>
            <b className="jalur-pos" style={{ left: tengah(i) }}>{p.selesai ? '✓' : p.nomor}</b>
            <span className="jalur-papan">
              {p.aktif && <em>Kamu di sini</em>}
              <span>{p.tanda && <i aria-label="ditandai">🔖 </i>}{p.judul}{p.selesai && <span className="sr">, sudah dibaca</span>}</span>
              <span className="garis-maju" style={{ width: `${(p.selesai ? 1 : p.maju) * 100}%` }} />
            </span>
          </a>
        </li>
      ))}
      {cincin && <li className="jalur-cincin" aria-hidden="true" style={cincin} />}
      <li className="jalur-tamat"><b className="jalur-pos" style={{ left: tengah(pos.length) }} aria-hidden="true">🏁</b><span>Tamat</span></li>
    </ol>
  );
}
