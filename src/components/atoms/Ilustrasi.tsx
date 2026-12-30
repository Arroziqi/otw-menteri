// Ilustrasi SVG buatan sendiri; warna mengikuti token tema.
const Bintang = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path className="kilau" transform={`translate(${x} ${y}) scale(${s})`} d="M0-9C1-3 3-1 9 0 3 1 1 3 0 9-1 3-3 1-9 0-3-1-1-3 0-9z" fill="var(--warn)" />
);
const GAMBAR = {
  kosong: (
    <g className="melayang">
      <rect x="58" y="24" width="84" height="104" rx="12" fill="var(--surface-2)" stroke="var(--brand)" strokeWidth="3" />
      <rect x="80" y="14" width="40" height="20" rx="7" fill="var(--brand)" />
      <circle cx="100" cy="80" r="26" fill="var(--ok-bg)" />
      <path d="M87 80l9 10 18-20" fill="none" stroke="var(--ok)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  trofi: (
    <g className="melayang">
      <path d="M72 30h56v30a28 28 0 0 1-56 0z" fill="var(--warn)" />
      <path d="M72 38H56c0 18 8 27 21 28M128 38h16c0 18-8 27-21 28" fill="none" stroke="var(--warn)" strokeWidth="7" />
      <path d="M94 86h12v20H94z" fill="var(--warn)" />
      <rect x="74" y="104" width="52" height="18" rx="5" fill="var(--brand)" />
      <path d="M100 42l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="var(--surface)" />
    </g>
  ),
  buku: (
    <g className="melayang">
      <path d="M100 46C82 32 60 32 40 38v76c20-6 42-6 60 8z" fill="var(--surface-2)" stroke="var(--brand)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M100 46c18-14 40-14 60-8v76c-20-6-42-6-60 8z" fill="var(--surface)" stroke="var(--brand-2)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M54 56q18-4 32 4M54 72q18-4 32 4M54 88q18-4 32 4M114 60q14-8 32-4M114 76q14-8 32-4" fill="none" stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
};
export type NamaIlustrasi = keyof typeof GAMBAR;
/** Ilustrasi SVG buatan sendiri untuk keadaan kosong, mulai tes, dan hasil. */
export const Ilustrasi = ({ nama }: {
  /** Gambar yang dipakai. */
  nama: NamaIlustrasi;
}) => (
  <svg className="ilustrasi" viewBox="0 0 200 140" aria-hidden="true">
    <ellipse cx="100" cy="131" rx="52" ry="6" fill="var(--line)" />
    {GAMBAR[nama]}
    <Bintang x={34} y={36} /><Bintang x={168} y={28} s={0.7} /><Bintang x={162} y={96} s={0.5} />
  </svg>
);
