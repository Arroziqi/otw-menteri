import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { Model } from './Model';

export interface Arah { x: number; y: number }
function Melayang({ modul, arah, diam, onSiap }: { modul: string; arah: { current: Arah }; diam: boolean; onSiap: () => void }) {
  const g = useRef<Group>(null);
  const siap = useRef(false);
  useFrame((s, dt) => {
    if (!siap.current) { siap.current = true; onSiap(); }
    if (diam) return;
    const t = s.clock.elapsedTime, k = Math.min(1, dt * 6), m = g.current!;
    m.rotation.y += (arah.current.x * 1.6 + Math.sin(t * 0.7) * 0.45 - m.rotation.y) * k;
    m.rotation.x += (arah.current.y * 0.9 - m.rotation.x) * k;
    m.position.y = Math.sin(t * 1.4) * 0.1;
    m.position.z += (Math.hypot(arah.current.x, arah.current.y) * 0.8 - m.position.z) * k;
  });
  // Orbit kecil memberi rasa kedalaman.
  const orbit = useRef<Group>(null);
  useFrame((_, dt) => { if (!diam) orbit.current!.rotation.y += dt * 0.5; });
  return (
    <>
      <group ref={g}><Model modul={modul} /></group>
      <group ref={orbit} rotation={[0.25, 0, 0.12]}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.05) * 1.9, Math.sin(i * 2.1) * 0.5, Math.sin(i * 1.05) * 1.9]}>
            <octahedronGeometry args={[i % 2 ? 0.07 : 0.12]} />
            <meshStandardMaterial color={i % 2 ? '#fbbf24' : '#ff7a1a'} emissive="#ff7a1a" emissiveIntensity={0.5} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function ModelScene({ aktif, onHilang, ...p }: { modul: string; arah: { current: Arah }; diam: boolean; aktif: boolean; onHilang: () => void; onSiap: () => void }) {
  return (
    <Canvas camera={{ position: [0, 0.3, 5], fov: 40 }} dpr={[1, 1.75]} frameloop={!aktif ? 'never' : p.diam ? 'demand' : 'always'} style={{ touchAction: 'pan-y' }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onHilang)}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <pointLight position={[-3, -1, 2]} intensity={18} color="#e879f9" />
      <Melayang {...p} />
    </Canvas>
  );
}
