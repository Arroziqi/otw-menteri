const BENTUK = {
  buku: 'M24 12C18 7 9 7 3 9v28c6-2 15-2 21 3 6-5 15-5 21-3V9c-6-2-15-2-21 3zm0 0v28',
  bintang: 'M24 3c3 14 7 18 21 21-14 3-18 7-21 21-3-14-7-18-21-21C17 21 21 17 24 3z',
  cincin: 'M24 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36zm0 9a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  pena: 'M8 40l4-12L32 8l8 8-20 20zM28 12l8 8',
  halaman: 'M11 5h19l9 9v29H11zM30 5v9h9M17 22h16M17 29h16M17 36h9',
};
// [bentuk, kiri %, atas %, ukuran px, kedalaman, warna]
const BENDA: [keyof typeof BENTUK, number, number, number, number, number][] = [
  ['buku', 4, 14, 84, 3, 0], ['bintang', 90, 10, 46, 4, 1], ['cincin', 84, 46, 110, 2, 0], ['pena', 7, 62, 62, 4, 1],
  ['halaman', 93, 78, 70, 3, 2], ['bintang', 14, 36, 22, 1, 2], ['halaman', 2, 90, 96, 1, 0], ['buku', 78, 24, 40, 1, 2],
  ['cincin', 16, 82, 36, 2, 1], ['pena', 88, 62, 34, 1, 0], ['bintang', 70, 90, 30, 3, 1], ['buku', 38, 96, 52, 2, 2],
];
/** Latar berlapis: benda melayang pada kedalaman berbeda, digerakkan `lib/efek.ts`. Tidak dipakai di layar soal. */
export const Latar = () => (
  <div className="latar" aria-hidden="true">
    <div className="latar-lantai" />
    {BENDA.map(([bentuk, x, y, s, d, w], i) => (
      <span key={i} className="benda" data-warna={w} style={{ left: `${x}%`, top: `${y}%`, width: s, '--d': d } as React.CSSProperties}>
        <svg viewBox="0 0 48 48" style={{ animationDelay: `${-i * 1.3}s` }}><path d={BENTUK[bentuk]} /></svg>
      </span>
    ))}
  </div>
);
