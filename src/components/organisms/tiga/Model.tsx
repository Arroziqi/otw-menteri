// Satu benda 3D per modul TWK, dari geometri prosedural (tanpa aset unduhan). Tinggi sekitar 2 satuan.
const UNGU = '#8b5cf6', BIRU = '#6366f1', AKSEN = '#ff7a1a', KERTAS = '#fff6e5', EMAS = '#fbbf24', GELAP = '#312e81';
type V = [number, number, number];
const M = ({ warna }: { warna: string }) => <meshStandardMaterial color={warna} roughness={0.4} metalness={0.15} />;
const Kotak = ({ p = [0, 0, 0], r, s, w }: { p?: V; r?: V; s: V; w: string }) => <mesh position={p} rotation={r}><boxGeometry args={s} /><M warna={w} /></mesh>;
const Tabung = ({ p = [0, 0, 0], r, a, b = a, t, w, sisi = 24 }: { p?: V; r?: V; a: number; b?: number; t: number; w: string; sisi?: number }) => <mesh position={p} rotation={r}><cylinderGeometry args={[a, b, t, sisi]} /><M warna={w} /></mesh>;
const Bola = ({ p = [0, 0, 0], a, w }: { p?: V; a: number; w: string }) => <mesh position={p}><sphereGeometry args={[a, 24, 18]} /><M warna={w} /></mesh>;
const Torus = ({ p = [0, 0, 0], r, a, t, w, busur }: { p?: V; r?: V; a: number; t: number; w: string; busur?: number }) => <mesh position={p} rotation={r}><torusGeometry args={[a, t, 10, 48, busur]} /><M warna={w} /></mesh>;
const lima = [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5 + Math.PI / 2);

const BENDA: Record<string, () => React.JSX.Element> = {
  // 01 gulungan naskah
  '01': () => <>
    <Kotak s={[1.3, 1.5, 0.08]} w={KERTAS} />
    {[0.8, -0.8].map((y) => <group key={y} position={[0, y, 0]}><Tabung r={[0, 0, Math.PI / 2]} a={0.17} t={1.55} w={EMAS} /><Bola p={[0.84, 0, 0]} a={0.12} w={AKSEN} /><Bola p={[-0.84, 0, 0]} a={0.12} w={AKSEN} /></group>)}
    {[0.4, 0.15, -0.1, -0.35].map((y) => <Kotak key={y} p={[0, y, 0.06]} s={[0.9, 0.07, 0.03]} w={BIRU} />)}
  </>,
  // 02 lima nilai yang saling terhubung
  '02': () => <>
    <Torus a={0.82} t={0.05} w={KERTAS} />
    {lima.map((s, i) => <Bola key={i} p={[Math.cos(s) * 0.82, Math.sin(s) * 0.82, 0]} a={0.24} w={[AKSEN, EMAS, UNGU, BIRU, '#22d3ee'][i]} />)}
    <mesh><octahedronGeometry args={[0.36]} /><M warna={AKSEN} /></mesh>
  </>,
  // 03 buku terbuka
  '03': () => <group rotation={[-0.5, 0, 0]}>
    {[-1, 1].map((k) => <group key={k} rotation={[0, -k * 0.28, 0]}>
      <Kotak p={[k * 0.55, 0, -0.08]} s={[1.12, 1.5, 0.08]} w={UNGU} />
      <Kotak p={[k * 0.52, 0, 0.02]} s={[1, 1.38, 0.12]} w={KERTAS} />
      {[0.4, 0.15, -0.1, -0.35].map((y) => <Kotak key={y} p={[k * 0.52, y, 0.09]} s={[0.72, 0.06, 0.02]} w={BIRU} />)}
    </group>)}
    <Kotak p={[0.12, -0.65, 0.12]} s={[0.14, 0.7, 0.03]} w={AKSEN} />
  </group>,
  // 04 tumpukan kitab pasal
  '04': () => <>
    {[[BIRU, -0.6, 0.1], [AKSEN, -0.2, -0.18], [UNGU, 0.2, 0.22]].map(([w, y, r]) => <group key={w as string} position={[0, y as number, 0]} rotation={[0, r as number, 0]}>
      <Kotak s={[1.5, 0.34, 1.05]} w={w as string} /><Kotak p={[0.05, 0, 0.02]} s={[1.46, 0.24, 1.05]} w={KERTAS} />
    </group>)}
    <Torus p={[0, 0.75, 0]} a={0.2} t={0.08} busur={4.4} r={[0, 0, 0.6]} w={EMAS} />
    <Torus p={[0, 0.5, 0]} a={0.2} t={0.08} busur={4.4} r={[0, 0, 3.74]} w={EMAS} />
  </>,
  // 05 gedung berpilar
  '05': () => <>
    <Kotak p={[0, -0.85, 0]} s={[2, 0.2, 0.9]} w={GELAP} />
    {[-0.72, -0.24, 0.24, 0.72].map((x) => <Tabung key={x} p={[x, -0.15, 0.1]} a={0.12} t={1.2} w={KERTAS} />)}
    <Kotak p={[0, 0.52, 0]} s={[1.9, 0.16, 0.85]} w={UNGU} />
    <mesh position={[0, 0.9, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.45, 1, 0.65]}><coneGeometry args={[0.9, 0.6, 4]} /><M warna={AKSEN} /></mesh>
  </>,
  // 06 bola dunia bercincin
  '06': () => <>
    <Bola a={0.7} w={BIRU} />
    {[[0.3, 0.35, 0.55], [-0.45, -0.1, 0.45], [0.2, -0.4, 0.5], [-0.15, 0.55, 0.38], [0.55, 0, -0.4]].map((p, i) => <Bola key={i} p={p as V} a={0.17} w="#34d399" />)}
    <Torus r={[1.2, 0.3, 0]} a={0.98} t={0.045} w={AKSEN} /><Torus r={[0.2, 1.2, 0]} a={0.88} t={0.025} w={KERTAS} />
  </>,
  // 07 obor perjuangan
  '07': () => <>
    <Tabung p={[0, -0.45, 0]} a={0.2} b={0.1} t={1.1} w={GELAP} /><Tabung p={[0, 0.2, 0]} a={0.42} b={0.22} t={0.25} w={EMAS} />
    <mesh position={[0, 0.72, 0]}><coneGeometry args={[0.36, 0.85, 12]} /><meshStandardMaterial color={AKSEN} emissive={AKSEN} emissiveIntensity={0.55} flatShading /></mesh>
    <mesh position={[0.05, 0.62, 0.14]}><coneGeometry args={[0.2, 0.55, 8]} /><meshStandardMaterial color={EMAS} emissive={EMAS} emissiveIntensity={0.7} flatShading /></mesh>
  </>,
  // 08 timbangan
  '08': () => <>
    <Tabung p={[0, -0.1, 0]} a={0.08} t={1.6} w={KERTAS} /><Tabung p={[0, -0.95, 0]} a={0.55} b={0.65} t={0.18} w={GELAP} /><Kotak p={[0, 0.65, 0]} s={[1.9, 0.1, 0.12]} w={EMAS} /><Bola p={[0, 0.82, 0]} a={0.15} w={AKSEN} />
    {[-0.88, 0.88].map((x) => <group key={x} position={[x, 0.2, 0]}>{[-0.2, 0.2].map((d) => <Kotak key={d} p={[d, 0.18, 0]} r={[0, 0, d * 1.9]} s={[0.025, 0.6, 0.025]} w={KERTAS} />)}<Tabung p={[0, -0.12, 0]} a={0.42} b={0.26} t={0.12} w={UNGU} /></group>)}
  </>,
  // 09 perisai
  '09': () => <>
    <Tabung p={[0, 0, 0]} r={[Math.PI / 2, 0, 0]} a={0.95} t={0.24} sisi={6} w={UNGU} />
    <Tabung p={[0, 0, 0.14]} r={[Math.PI / 2, 0, 0]} a={0.72} t={0.14} sisi={6} w={KERTAS} />
    <Kotak p={[-0.2, -0.1, 0.26]} r={[0, 0, -0.75]} s={[0.16, 0.45, 0.1]} w={AKSEN} /><Kotak p={[0.14, 0.02, 0.26]} r={[0, 0, 0.65]} s={[0.16, 0.8, 0.1]} w={AKSEN} />
  </>,
  // 10 balon percakapan
  '10': () => <>
    <mesh position={[-0.25, 0.3, 0]} scale={[1.25, 0.9, 0.55]}><sphereGeometry args={[0.65, 28, 20]} /><M warna={UNGU} /></mesh>
    <mesh position={[-0.75, -0.25, 0]} rotation={[0, 0, 2.5]}><coneGeometry args={[0.2, 0.45, 12]} /><M warna={UNGU} /></mesh>
    <mesh position={[0.45, -0.4, 0.4]} scale={[1.2, 0.85, 0.5]}><sphereGeometry args={[0.45, 28, 20]} /><M warna={AKSEN} /></mesh>
    {[-0.6, -0.25, 0.1].map((x) => <Bola key={x} p={[x, 0.3, 0.38]} a={0.09} w={KERTAS} />)}
  </>,
};
export const Model = ({ modul }: { modul: string }) => { const B = BENDA[modul] ?? BENDA['03']; return <B />; };
