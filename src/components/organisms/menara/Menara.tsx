import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { adaWebGL, Jaga, kurangiGerak } from '../tiga/webgl';
import { MenaraStatis } from './MenaraStatis';
import type { Anak } from './posisi';

// three.js hanya diunduh bila WebGL tersedia.
const Scene = lazy(() => import('./MenaraScene'));

interface Props {
  /** Satu anak tangga per modul. */
  anak: Anak[];
  /** Paksa pengganti statis, seperti di perangkat tanpa WebGL. */
  tanpa3D?: boolean;
}
/** Menara modul 3D: geser untuk memutar, ketuk anak tangga untuk membuka modul. */
export function Menara({ anak, tanpa3D = false }: Props) {
  const wadah = useRef<HTMLDivElement>(null);
  const putar = useRef({ sudut: 0.4, geser: false });
  const x = useRef(0);
  const [bisa, setBisa] = useState(false);
  const [siap, setSiap] = useState(false);
  const [aktif, setAktif] = useState(true);
  const [diam, setDiam] = useState(false);
  const [sorot, setSorot] = useState<Anak>();

  useEffect(() => {
    setBisa(!tanpa3D && adaWebGL());
    setDiam(kurangiGerak());
    const io = new IntersectionObserver(([e]) => setAktif(e.isIntersecting));
    io.observe(wadah.current!);
    return () => io.disconnect();
  }, [tanpa3D]);

  const statis = <MenaraStatis anak={anak} />;
  return (
    <figure className="menara">
      <div
        ref={wadah}
        className="menara-panggung"
        role="img"
        aria-label={`Menara ${anak.length} modul, ${anak.filter((a) => a.selesai).length} sudah selesai dibaca`}
        onPointerDown={(e) => { putar.current.geser = true; x.current = e.clientX; }}
        onPointerMove={(e) => {
          if (!putar.current.geser) return;
          putar.current.sudut += (e.clientX - x.current) * 0.01;
          x.current = e.clientX;
        }}
        onPointerUp={() => (putar.current.geser = false)}
        onPointerCancel={() => (putar.current.geser = false)}
        onPointerLeave={() => (putar.current.geser = false)}
      >
        {bisa ? (
          <Jaga ganti={statis}>
            {!siap && <div className="menara-tunggu">{statis}</div>}
            <Suspense fallback={null}>
              <Scene onSiap={() => setSiap(true)} anak={anak} putar={putar} diam={diam} aktif={aktif} onSorot={setSorot} onHilang={() => setBisa(false)} />
            </Suspense>
          </Jaga>
        ) : statis}
      </div>
      <figcaption aria-hidden="true">
        {sorot ? `Modul ${sorot.modul}: ${sorot.judul}` : bisa ? 'Geser untuk memutar · ketuk anak tangga untuk membuka modul' : 'Satu anak tangga per modul'}
      </figcaption>
    </figure>
  );
}
