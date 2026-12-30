import { useEffect, useState } from 'react';
import teks from '../../content/data/cadangan.json';

interface Props {
  /** Paksa pesan tertentu (untuk story). Tanpa ini, pesan muncul hanya bila penyimpanan bermasalah. */
  keadaan?: 'diblokir' | 'penuh';
}
/** Peringatan bila `localStorage` diblokir, atau penulisan gagal (event `penyimpanan-gagal`). */
export function PeringatanSimpan({ keadaan }: Props) {
  const [kini, setKini] = useState(keadaan);
  useEffect(() => {
    if (keadaan) return setKini(keadaan);
    try { void localStorage.length; } catch { setKini('diblokir'); }
    const gagal = () => setKini('penuh');
    addEventListener('penyimpanan-gagal', gagal);
    return () => removeEventListener('penyimpanan-gagal', gagal);
  }, [keadaan]);
  return kini ? <p className="kartu peringatan" role="alert">{teks[kini]}</p> : null;
}
