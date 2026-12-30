import { IkonModul } from '../atoms/IkonModul';

interface Props {
  /** Nomor modul, menentukan warna sampul dan ikon. */
  modul: string;
  judul: string;
  /** Baris kecil di bawah judul. */
  keterangan: string;
  /** Tujuan tautan. Tanpa nilai: buku pudar dan tidak bisa diklik. */
  href?: string;
  /** Teks pita status. */
  status?: string;
  /** Pita status hijau. */
  selesai?: boolean;
}
/** Modul sebagai buku 3D: tepi halaman, serta judul dan ikon yang dicetak timbul pada sampul keras. */
export function BukuModul({ modul, judul, keterangan, href, status, selesai }: Props) {
  const Tag = href ? 'a' : 'div';
  return (
    <Tag className="buku" href={href} title={judul} data-miring data-warna={(Number(modul) || 0) % 4} data-kosong={!href || undefined}>
      <span className="buku-badan">
        <span className="buku-belakang" />
        <span className="buku-halaman" />
        <span className="buku-sampul">
          <span className="buku-nomor">Modul {modul}</span>
          <span className="buku-ikon"><IkonModul modul={modul} /></span>
          <span className="buku-judul"><strong>{judul}</strong></span>
          <span className="buku-kaki">
            <span className="buku-ket">{keterangan}</span>
            {status && <span className={selesai ? 'buku-status selesai' : 'buku-status'}>{status}</span>}
          </span>
        </span>
      </span>
    </Tag>
  );
}
