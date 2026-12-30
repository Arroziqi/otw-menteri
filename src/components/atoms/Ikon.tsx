const JALUR = {
  sampul: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  punggung: 'M4 4h4v16H4zM10 6h4v14h-4zM16.5 5.5l3.8-1 3 15.2-3.8.8zM2 22h20',
  ringkas: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  papan: 'M8 4H5v17h14V4h-3M9 2.5h6V6H9zM8.5 11h7M8.5 15h7',
  gulungan: 'M7 4h12a2 2 0 0 1 0 4h-2v11a2 2 0 0 1-2 2H5a2 2 0 0 1 0-4h2V6a2 2 0 0 0-4 0v2h4M10 9h4M10 13h4',
  peta: 'M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 18h6a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h6',
  kartu: 'M3 6h11v15H3zM8 6V3h13v15h-7',
  cari: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
};
export type NamaIkon = keyof typeof JALUR;
/** Ikon garis kecil untuk tombol dan kotak cari. Hiasan: beri label pada induknya. */
export const Ikon = ({ nama }: {
  /** Gambar yang dipakai. */
  nama: NamaIkon;
}) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={JALUR[nama]} />
  </svg>
);
