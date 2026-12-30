import { useEffect, useRef, useState } from 'react';

interface Props {
  /** Angka tujuan. */
  nilai: number;
  /** Lama hitungan naik, dalam milidetik. */
  ms?: number;
}
/** Angka yang naik dari 0. Pembaca layar langsung mendapat nilai akhir; tanpa animasi bila gerak dikurangi. */
export function Angka({ nilai, ms = 900 }: Props) {
  const [tampil, setTampil] = useState(nilai);
  const bingkai = useRef(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setTampil(nilai);
    let awal: number | undefined;
    const jalan = (t: number) => {
      const p = Math.min(1, (t - (awal ??= t)) / ms);
      setTampil(Math.round(nilai * (1 - (1 - p) ** 3)));
      if (p < 1) bingkai.current = requestAnimationFrame(jalan);
    };
    bingkai.current = requestAnimationFrame(jalan);
    // Tab di latar belakang tidak menjalankan rAF: pastikan angka akhir tetap muncul.
    const pasti = setTimeout(() => setTampil(nilai), ms + 100);
    return () => { cancelAnimationFrame(bingkai.current); clearTimeout(pasti); };
  }, [nilai, ms]);
  return <><span aria-hidden="true">{tampil}</span><span className="sr">{nilai}</span></>;
}
