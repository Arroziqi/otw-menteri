import { useEffect, useRef, useState } from 'react';

export interface Seri { id: string; nama: string }
export interface TitikGrafik {
  /** Label sumbu datar, mis. "29 Des". */
  label: string;
  judul: string;
  /** Persen 0–100 per id seri; seri yang tidak diukur dikosongkan. */
  nilai: Record<string, number | undefined>;
  /** Teks nilai mentah per seri, mis. "85/150". */
  mentah: Record<string, string | undefined>;
}
const T = 220, KIRI = 34, KANAN = 40, ATAS = 12, BAWAH = 26;

/** Garis tren persen, satu sumbu. Arahkan atau pakai panah untuk rincian; ketuk garis atau legenda untuk memilih seri. */
export function GrafikTren({ titik, seri, fokus, onFokus, ambang }: {
  titik: TitikGrafik[];
  /** Urutannya menentukan warna (`data-seri`). */
  seri: Seri[];
  /** Id seri yang disorot; lainnya diredupkan. */
  fokus?: string;
  onFokus?: (id: string) => void;
  /** Garis acuan mendatar dalam persen. */
  ambang?: { nilai: number; label: string };
}) {
  const wadah = useRef<HTMLDivElement>(null);
  const [lebar, setLebar] = useState(600);
  const [kena, setKena] = useState<number>();
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setLebar(e.contentRect.width));
    ro.observe(wadah.current!);
    return () => ro.disconnect();
  }, []);
  const n = titik.length;
  const x = (i: number) => (n < 2 ? (KIRI + lebar - KANAN) / 2 : KIRI + 6 + (i * (lebar - KIRI - KANAN - 6)) / (n - 1));
  const y = (v: number) => ATAS + ((100 - v) * (T - ATAS - BAWAH)) / 100;
  const i = kena !== undefined && kena < n ? kena : undefined;
  const dekat = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    const k = titik.reduce((a, _, j) => (Math.abs(x(j) - px) < Math.abs(x(a) - px) ? j : a), 0);
    const jarak = (id: string) => Math.abs(y(titik[k].nilai[id]!) - py);
    const s = seri.filter((s) => titik[k].nilai[s.id] !== undefined).sort((a, b) => jarak(a.id) - jarak(b.id))[0];
    return { k, s };
  };
  // Label ujung garis digeser bila nilainya berdekatan supaya tidak bertumpuk.
  const ujung: Record<string, number> = {};
  let bawah = -Infinity;
  for (const [id, v] of seri.flatMap((s) => { const t = titik.findLast((t) => t.nilai[s.id] !== undefined); return t ? [[s.id, y(t.nilai[s.id]!)] as const] : []; }).sort((a, b) => a[1] - b[1])) {
    bawah = ujung[id] = Math.max(v, bawah + 12);
  }
  // Label sumbu datar dijarangkan supaya tidak bertumpuk.
  const tiap = Math.max(1, Math.ceil((n * 52) / Math.max(1, lebar - KIRI - KANAN)));

  return (
    <div className="grafik" ref={wadah}>
      <div className="grafik-legenda" role="group" aria-label="Pilih tes pada grafik">
        {seri.map((s, k) => <button key={s.id} type="button" data-seri={k} aria-pressed={fokus === s.id} onClick={() => onFokus?.(s.id)}><i aria-hidden="true" />{s.nama}</button>)}
      </div>
      <div className="grafik-bidang">
        <svg
          width={lebar} height={T} viewBox={`0 0 ${lebar} ${T}`} tabIndex={0} role="img"
          aria-label={`Tren nilai dalam persen, ${n} pengerjaan. Panah kiri dan kanan untuk rincian; angka lengkap ada di tabel.`}
          onPointerMove={(e) => setKena(dekat(e).k)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setKena(undefined)}
          onClick={(e) => { const { k, s } = dekat(e); setKena(k); if (s) onFokus?.(s.id); }}
          onBlur={() => setKena(undefined)}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
            e.preventDefault();
            const d = e.key === 'ArrowRight' ? 1 : -1;
            setKena((k) => Math.min(n - 1, Math.max(0, k === undefined ? n - 1 : k + d)));
          }}
        >
          {[0, 25, 50, 75, 100].map((v) => <g key={v} className="grafik-kisi"><line x1={KIRI} x2={lebar - KANAN} y1={y(v)} y2={y(v)} /><text x={KIRI - 6} y={y(v) + 4} textAnchor="end">{v}%</text></g>)}
          {titik.map((t, j) => (n - 1 - j) % tiap === 0 && <text key={j} x={x(j)} y={T - 6} textAnchor="middle">{t.label}</text>)}
          {ambang && <line className="grafik-ambang" x1={KIRI} x2={lebar - KANAN} y1={y(ambang.nilai)} y2={y(ambang.nilai)} />}
          {i !== undefined && <line className="grafik-bidik" x1={x(i)} x2={x(i)} y1={ATAS} y2={T - BAWAH} />}
          {seri.map((s, k) => {
            const ada = titik.flatMap((t, j) => (t.nilai[s.id] === undefined ? [] : [[x(j), y(t.nilai[s.id]!), j]]));
            if (!ada.length) return null;
            const akhir = ada[ada.length - 1];
            return (
              <g key={s.id} data-seri={k} className="grafik-seri" data-redup={(fokus && fokus !== s.id) || undefined}>
                <path key={n} pathLength={1} d={ada.map(([px, py], m) => `${m ? 'L' : 'M'}${px} ${py}`).join('')} />
                {ada.map(([px, py, j]) => <circle key={j} cx={px} cy={py} r={i === j ? 6 : 4} />)}
                <text x={akhir[0] + 9} y={ujung[s.id] + 4}>{s.id}</text>
              </g>
            );
          })}
        </svg>
        {i !== undefined && (
          <div className="grafik-petunjuk" style={{ left: Math.min(Math.max(x(i), 90), lebar - 90) }} role="status">
            <span><strong>{titik[i].label}</strong> <span className="redup">{titik[i].judul}</span></span>
            {seri.map((s, k) => titik[i].nilai[s.id] !== undefined && <span key={s.id} data-seri={k}><i aria-hidden="true" /> {s.id} <b>{titik[i].nilai[s.id]}%</b> <span className="redup">{titik[i].mentah[s.id]}</span></span>)}
          </div>
        )}
      </div>
      {ambang && <p className="redup grafik-ket"><i aria-hidden="true" />{ambang.label}</p>}
      <div className="sr"><table>
        <caption>Nilai per pengerjaan</caption>
        <thead><tr><th>Tanggal</th><th>Paket</th>{seri.map((s) => <th key={s.id}>{s.id}</th>)}</tr></thead>
        <tbody>{titik.map((t, j) => <tr key={j}><td>{t.label}</td><td>{t.judul}</td>{seri.map((s) => <td key={s.id}>{t.mentah[s.id] ?? '-'}</td>)}</tr>)}</tbody>
      </table></div>
    </div>
  );
}
