import { TeksRumus } from '../atoms/TeksRumus';
import type { ReactNode } from 'react';
import { Badge } from '../atoms/Badge';
import { DataTable } from '../molecules/DataTable';
import { SourceList } from '../molecules/SourceList';
import type { Materi } from '../../lib/types';

const Daftar = ({ id, judul, isi }: { id: string; judul: string; isi: string[] }) => (
  <section id={id} data-judul={judul}>
    <h2>{judul}</h2>
    <ul>{isi.map((x) => <li key={x}><TeksRumus teks={x} /></li>)}</ul>
  </section>
);

interface Props {
  /** Isi modul sesuai skema di `content.config.ts`. */
  m: Materi;
  /** Slot adegan 3D, dihidrasi terpisah supaya badan materi tetap statis. */
  panggung?: ReactNode;
}
/** Halaman materi bergaya buku. */
export const MateriTemplate = ({ m, panggung }: Props) => (
  <article className="halaman-buku">
    <header className="sampul-bab">
      <div>
        <p className="eyebrow">Modul {m.modul} · {m.kompetensi}</p>
        <h1>{m.judul}</h1>
      </div>
      {panggung}
    </header>
    {m.status === 'draf' && <p><Badge text="Draf: fakta belum diperiksa" nada="warn" /></p>}
    <Daftar id="tujuan" judul="Tujuan belajar" isi={m.tujuan} />
    <Daftar id="peta" judul="Peta konsep" isi={m.peta} />
    {m.bagian.map((b, i) => (
      <section key={b.judul} id={`b${i}`} data-judul={b.judul}>
        <h2>{b.judul} <Badge text={b.label} nada={b.label === 'Resmi' ? 'ok' : undefined} /></h2>
        {b.paragraf?.map((p) => <p key={p}><TeksRumus teks={p} /></p>)}
        {b.butir && <ul>{b.butir.map((x) => <li key={x}><TeksRumus teks={x} /></li>)}</ul>}
        {b.tabel && <DataTable {...b.tabel} />}
        <p className="redup">Rujukan: {b.rujukan.map((r) => <a key={r} href={`#sumber-${r}`}> [{r}]</a>)}</p>
      </section>
    ))}
    <Daftar id="jebakan" judul="Jebakan soal" isi={m.jebakan} />
    <Daftar id="ringkasan" judul="Ringkasan cepat" isi={m.ringkasan} />
    <section id="sumber" data-judul="Sumber"><h2>Sumber</h2><SourceList sumber={m.sumber} /></section>
  </article>
);
