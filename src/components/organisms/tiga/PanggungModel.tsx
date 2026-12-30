import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { IkonModul } from '../../atoms/IkonModul';
import { adaWebGL, Jaga, kurangiGerak } from './webgl';

const Scene = lazy(() => import('./ModelScene'));

interface Props {
  /** Nomor modul yang modelnya ditampilkan. */
  modul: string;
  /** Paksa ikon statis. */
  tanpa3D?: boolean;
}
/** Model 3D satu modul yang melayang dan mengikuti penunjuk. */
export function PanggungModel({ modul, tanpa3D = false }: Props) {
  const wadah = useRef<HTMLDivElement>(null);
  const arah = useRef({ x: 0, y: 0 });
  const [bisa, setBisa] = useState(false);
  const [siap, setSiap] = useState(false);
  const [aktif, setAktif] = useState(true);
  const [diam, setDiam] = useState(false);
  useEffect(() => {
    setBisa(!tanpa3D && adaWebGL());
    setDiam(kurangiGerak());
    const io = new IntersectionObserver(([e]) => setAktif(e.isIntersecting));
    io.observe(wadah.current!);
    return () => io.disconnect();
  }, [tanpa3D]);
  const statis = <span className="panggung-statis"><IkonModul modul={modul} /></span>;
  return (
    <div ref={wadah} className="panggung" aria-hidden="true"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        arah.current = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
      }}
      onPointerLeave={() => (arah.current = { x: 0, y: 0 })}>
      {(!bisa || !siap) && statis}
      {bisa && (
        <Jaga ganti={statis}>
          <Suspense fallback={null}>
            <Scene modul={modul} arah={arah} diam={diam} aktif={aktif} onSiap={() => setSiap(true)} onHilang={() => setBisa(false)} />
          </Suspense>
        </Jaga>
      )}
    </div>
  );
}
