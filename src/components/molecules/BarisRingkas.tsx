interface Props {
  /** Label pendek di kiri, mis. nomor modul. */
  nomor: string;
  judul: string;
  /** Baris kecil di bawah judul. */
  keterangan: string;
  /** Tanpa nilai: baris pudar dan tidak bisa diklik. */
  href?: string;
  /** Teks status di kanan. */
  cap?: string;
  /** Warna status. */
  status?: 'baru' | 'berjalan' | 'selesai';
}
/** Satu butir daftar yang padat: untuk yang ingin langsung ke inti. */
export function BarisRingkas({ nomor, judul, keterangan, href, cap, status = 'baru' }: Props) {
  const Tag = href ? 'a' : 'div';
  return (
    <Tag className="baris-ringkas" href={href} data-kosong={!href || undefined}>
      <b>{nomor}</b>
      <span><strong>{judul}</strong><small>{keterangan}</small></span>
      {cap && <em data-status={status}>{cap}</em>}
    </Tag>
  );
}
