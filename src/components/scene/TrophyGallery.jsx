import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { ACHIEVEMENTS } from '../../data/portfolioData';

function Trophy({ position, gold }) {
  return (
    <Float speed={1.4} floatIntensity={0.35} rotationIntensity={0.25}>
      <group position={position}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.16, 0.12, 16]} />
          <meshStandardMaterial color={gold ? '#c9a227' : '#8a7466'} metalness={0.65} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.08, 0.28, 16]} />
          <meshStandardMaterial color={gold ? '#f0d789' : '#c9b8a4'} metalness={0.7} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.46, 0]}>
          <torusGeometry args={[0.12, 0.02, 8, 16]} />
          <meshStandardMaterial color={gold ? '#c9a227' : '#8a7466'} metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

export default function TrophyGallery() {
  return (
    <div style={{ height: 220, borderRadius: '2rem', overflow: 'hidden', background: '#1c3829', marginTop: '1.5rem' }}>
      <Canvas camera={{ position: [0, 1.2, 4.2], fov: 42 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 2]} intensity={1.3} color="#fff1d6" />
        <Suspense fallback={null}>
          {ACHIEVEMENTS.map((item, i) => (
            <Trophy
              key={item.id}
              gold={item.highlight}
              position={[(i - (ACHIEVEMENTS.length - 1) / 2) * 0.72, 0, 0]}
            />
          ))}
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}
