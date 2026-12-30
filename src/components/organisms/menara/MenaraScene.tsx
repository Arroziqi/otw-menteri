import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import type { Group, Mesh } from 'three';
import { Model } from '../tiga/Model';
import { posisi, type Anak } from './posisi';

interface Putar { sudut: number; geser: boolean }
interface Props { anak: Anak[]; putar: { current: Putar }; diam: boolean; aktif: boolean; onSorot: (a?: Anak) => void; onHilang: () => void; onSiap: () => void }

function Pijakan({ a, i, sorot, onSorot }: { a: Anak; i: number; sorot: boolean; onSorot: (a?: Anak) => void }) {
  const angkat = useRef<Group>(null);
  const benda = useRef<Group>(null);
  useFrame((_, dt) => {
    const k = Math.min(1, dt * 10);
    angkat.current!.position.y += ((sorot ? 0.22 : 0) - angkat.current!.position.y) * k;
    if (sorot) benda.current!.rotation.y += dt * 3;
    else benda.current!.rotation.y += (i * 0.72 - 0.4 - benda.current!.rotation.y) * k;
  });
  const [x, y, z] = posisi(i);
  const warna = a.selesai ? '#fbbf24' : a.href ? '#22d3ee' : '#a5b4fc';
  return (
    <group position={[x, y, z]} rotation={[0, -i * 0.72, 0]}>
      {/* Sasaran klik diam di tempat. Bila yang terangkat ikut jadi sasaran, penunjuk lepas-masuk terus dan tangga berkedip. */}
      <mesh
        position={[0, 0.55, 0]}
        onPointerOver={(e) => { e.stopPropagation(); onSorot(a); }}
        onPointerOut={() => onSorot()}
        onClick={(e) => { e.stopPropagation(); if (e.delta < 6 && a.href) location.href = a.href; }}
      >
        <boxGeometry args={[1.2, 1.5, 0.9]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <group ref={angkat}>
        <mesh>
          <boxGeometry args={[1.15, 0.26, 0.85]} />
          <meshStandardMaterial color={warna} emissive={warna} emissiveIntensity={sorot ? 0.6 : a.href ? 0.3 : 0.05} roughness={0.35} metalness={0.2} transparent={!a.href} opacity={a.href ? 1 : 0.45} />
        </mesh>
        <group ref={benda} position={[0, 0.66, 0]} scale={a.href ? 0.48 : 0.34}><Model modul={a.modul} /></group>
        {a.selesai && (
          <mesh position={[0, 1.3, 0]}><octahedronGeometry args={[0.13]} /><meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={0.7} /></mesh>
        )}
      </group>
    </group>
  );
}

function Dunia({ anak, putar, diam, onSorot, onSiap }: Omit<Props, 'aktif' | 'onHilang'>) {
  const grup = useRef<Group>(null);
  const puncak = useRef<Mesh>(null);
  const [sorot, setSorot] = useState<string>();
  const sudahSiap = useRef(false);
  useFrame((s, dt) => {
    // Pengganti statis baru dilepas setelah bingkai pertama benar-benar digambar.
    if (!sudahSiap.current) { sudahSiap.current = true; onSiap(); }
    if (!diam && !putar.current.geser && !sorot) putar.current.sudut += dt * 0.18;
    const g = grup.current!;
    g.rotation.y += (putar.current.sudut - g.rotation.y) * Math.min(1, dt * 8);
    // Kamera diam selama satu tangga disorot, supaya sasaran klik tidak bergeser.
    if (!diam && !sorot) {
      const k = Math.min(1, dt * 3);
      s.camera.position.x += (s.pointer.x * 1.4 - s.camera.position.x) * k;
      s.camera.position.y += (2.6 + s.pointer.y * 1.1 - s.camera.position.y) * k;
      s.camera.lookAt(0, 0, 0);
    }
    if (!diam) {
      puncak.current!.rotation.y += dt * 1.2;
      puncak.current!.position.y = anak.length * 0.34 - 0.9 + Math.sin(s.clock.elapsedTime * 1.5) * 0.12;
    }
  });
  const pilih = (a?: Anak) => { setSorot(a?.modul); onSorot(a); };
  return (
    <group ref={grup}>
      <mesh><cylinderGeometry args={[0.16, 0.32, 3.8, 12]} /><meshStandardMaterial color="#c7d2fe" roughness={0.5} /></mesh>
      <mesh position={[0, -2.15, 0]}><cylinderGeometry args={[3, 3.3, 0.25, 48]} /><meshStandardMaterial color="#3730a3" roughness={0.8} /></mesh>
      <mesh position={[0, -2, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[3.05, 0.05, 8, 64]} /><meshStandardMaterial color="#ff7a1a" emissive="#ff7a1a" emissiveIntensity={0.6} /></mesh>
      {anak.map((a, i) => <Pijakan key={a.modul} a={a} i={i} sorot={sorot === a.modul} onSorot={pilih} />)}
      <mesh ref={puncak} position={[0, anak.length * 0.34 - 0.9, 0]}>
        <icosahedronGeometry args={[0.45]} />
        <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={0.7} flatShading />
      </mesh>
    </group>
  );
}

export default function MenaraScene({ aktif, onHilang, onSiap, ...p }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 2.6, 8.8], fov: 42 }}
      dpr={[1, 1.75]}
      frameloop={!aktif ? 'never' : p.diam ? 'demand' : 'always'}
      style={{ touchAction: 'pan-y' }}
      onCreated={({ gl, camera }) => {
        camera.lookAt(0, 0, 0);
        gl.domElement.addEventListener('webglcontextlost', onHilang);
      }}
    >
      <ambientLight intensity={1.3} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <pointLight position={[-4, 1, -3]} intensity={25} color="#e879f9" />
      <Dunia {...p} onSiap={onSiap} />
    </Canvas>
  );
}
