import { IkonModul } from '../atoms/IkonModul';

interface Props {
  /** Nomor modul, menentukan warna dan ikon. */
  modul: string;
  /** Dicetak tegak di punggung. */
  judul: string;
  /** Tujuan tautan. Tanpa nilai: buku pudar dan tidak bisa diklik. */
  href?: string;
  /** Nomor modul diberi label hijau. */
  selesai?: boolean;
}
/** Modul sebagai punggung buku yang berdiri di lemari. Taruh di dalam `.lemari`. */
export function PunggungBuku({ modul, judul, href, selesai }: Props) {
  const Tag = href ? 'a' : 'div';
  return (
    <span className="punggung-slot">
      <Tag className="punggung" href={href} title={judul} data-warna={(Number(modul) || 0) % 4} data-selesai={selesai || undefined} data-kosong={!href || undefined}>
        <IkonModul modul={modul} />
        <strong>{judul}</strong>
        <small><span className="sr">Modul </span>{modul}{selesai && <span className="sr">, selesai dibaca</span>}</small>
      </Tag>
    </span>
  );
}
