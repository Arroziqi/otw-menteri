interface Props {
  /** Label kecil di atas judul, mis. `Modul 01`. */
  label: string;
  judul: string;
  /** Baris di kaki lembar. */
  keterangan: string;
  href: string;
  /** Warna stempel. */
  status?: 'baru' | 'berjalan' | 'selesai';
  /** Teks stempel. */
  cap?: string;
}
// Bulatan yang sudah dihitamkan pada tiap baris, hanya hiasan.
const CONTOH = ['B', 'D', 'A'];
/** Satu paket latihan sebagai lembar jawaban yang dijepit di papan jalan. */
export function LembarSoal({ label, judul, keterangan, href, status = 'baru', cap = 'Belum dicoba' }: Props) {
  return (
    <a className="lembar" href={href} data-miring>
      <span className="lembar-jepit" aria-hidden="true" />
      <span className="lembar-kertas">
        <span className="cap">{label}</span>
        <strong>{judul}</strong>
        <span className="bulatan" aria-hidden="true">
          {CONTOH.map((isi, i) => (
            <span key={i}><b>{i + 1}.</b>{['A', 'B', 'C', 'D', 'E'].map((h) => <i key={h} data-isi={h === isi || undefined}>{h}</i>)}</span>
          ))}
        </span>
        <span className="lembar-kaki"><span>{keterangan}</span><span className="stempel" data-status={status}>{cap}</span></span>
      </span>
    </a>
  );
}
