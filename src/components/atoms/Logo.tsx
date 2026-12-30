/** Logo buatan sendiri: buku terbuka membentuk huruf M, dengan bintang warna aksen. Sama dengan `public/favicon.svg`. */
export const Logo = ({ ukuran = 34 }: {
  /** Sisi logo dalam piksel. */
  ukuran?: number;
}) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 64 64" aria-hidden="true" className="logo">
    <rect width="64" height="64" rx="16" fill="url(#logo-gradasi)" />
    <defs><linearGradient id="logo-gradasi" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4f46e5" /><stop offset="1" stopColor="#9333ea" /></linearGradient></defs>
    <path d="M11 50V27l13 9 8-13 8 13 13-9v23c-8-4-15-3-21 2-6-5-13-6-21-2z" fill="#fff" />
    <path d="M32 36v16" stroke="#4f46e5" strokeWidth="2.5" />
    <path className="logo-bintang" d="M32 4c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" fill="#ff7a1a" />
  </svg>
);
