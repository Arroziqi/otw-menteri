import { useEffect, useState } from 'react';

export const TES = ['TWK', 'TIU', 'TKP'] as const;
export type Tes = (typeof TES)[number];
export type PilihanTes = Tes | 'Semua';

/** Nomor modul ke tes: 01–10 TWK, 11–19 TIU, 20 ke atas TKP. */
export const tesModul = (modul: string): Tes => (Number(modul) <= 10 ? 'TWK' : Number(modul) <= 19 ? 'TIU' : 'TKP');

/** Tab tes yang sedang dipilih, sama di semua halaman (`localStorage` `pilih-tes`). */
export function useTes() {
  const [tes, setTes] = useState<PilihanTes>('Semua');
  useEffect(() => {
    try {
      const t = localStorage.getItem('pilih-tes') as PilihanTes;
      if (t === 'Semua' || TES.includes(t as Tes)) setTes(t);
    } catch { /* penyimpanan diblokir */ }
  }, []);
  const pilih = (t: PilihanTes) => {
    setTes(t);
    try { localStorage.setItem('pilih-tes', t); } catch { /* penyimpanan diblokir */ }
  };
  return [tes, pilih] as const;
}
