'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Stars } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const RADIUS = 1.48;

function toSphere(longitude: number, latitude: number, radius = RADIUS) {
  const phi = (90 - latitude) * Math.PI / 180;
  const theta = (longitude + 180) * Math.PI / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function Globe() {
  const globe = useRef<THREE.Group>(null);
  const land = useMemo(() => {
    const regions = [
      [-102, 43, 43, 27], [-62, -16, 23, 42], [-8, 51, 29, 17],
      [22, 5, 25, 38], [77, 36, 62, 31], [137, -25, 24, 15],
      [48, -19, 12, 10],
    ];
    const points: number[] = [];
    for (let lat = -65; lat <= 78; lat += 3.2) {
      for (let lon = -178; lon <= 180; lon += 3.2) {
        const inside = regions.some(([cx, cy, rx, ry]) => {
          const dx = Math.min(Math.abs(lon - cx), 360 - Math.abs(lon - cx)) / rx;
          const dy = (lat - cy) / ry;
          return dx * dx + dy * dy < 1;
        });
        if (inside) points.push(...toSphere(lon, lat, RADIUS * 1.009).toArray());
      }
    }
    return new Float32Array(points);
  }, []);

  const latitudeLines = useMemo(() => {
    return Array.from({ length: 9 }, (_, i) => {
      const lat = -72 + i * 18;
      return Array.from({ length: 121 }, (_, j) => toSphere(-180 + j * 3, lat, RADIUS * 1.003));
    });
  }, []);
  const longitudeLines = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => {
      const lon = -180 + i * 22.5;
      return Array.from({ length: 121 }, (_, j) => toSphere(lon, -90 + j * 1.5, RADIUS * 1.003));
    });
  }, []);

  useFrame((state, delta) => {
    if (globe.current) {
      globe.current.rotation.y += delta * 0.105;
      globe.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.16) * 0.055 - 0.12;
    }
  });

  return (
    <group ref={globe}>
      <mesh>
        <sphereGeometry args={[RADIUS, 64, 64]} />
        <meshPhysicalMaterial color="#061b36" roughness={0.34} metalness={0.42} clearcoat={0.9} clearcoatRoughness={0.18} emissive="#03132d" emissiveIntensity={0.55} />
      </mesh>
      <mesh scale={1.003}>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshBasicMaterial color="#20cfff" wireframe transparent opacity={0.13} />
      </mesh>
      {latitudeLines.map((points, i) => <Line key={`lat-${i}`} points={points} color="#1b8ba9" transparent opacity={0.27} lineWidth={0.65} />)}
      {longitudeLines.map((points, i) => <Line key={`lon-${i}`} points={points} color="#1b8ba9" transparent opacity={0.24} lineWidth={0.65} />)}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[land, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#67e8ff" size={0.019} sizeAttenuation transparent opacity={0.94} />
      </points>
      <mesh rotation={[Math.PI / 2.35, 0.25, 0.2]}>
        <torusGeometry args={[1.82, 0.006, 8, 180]} />
        <meshBasicMaterial color="#39dfff" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[Math.PI / 2.1, -0.35, -0.16]}>
        <torusGeometry args={[1.98, 0.003, 8, 180]} />
        <meshBasicMaterial color="#9a78ff" transparent opacity={0.38} />
      </mesh>
      {[[0.3, 0.7, 1.35], [-0.7, 0.25, 1.18], [0.95, -0.35, 0.82]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color={i === 1 ? '#b38aff' : '#8cf2ff'} />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene() {
  return (
    <div className="scene globe-scene">
      <Canvas
        camera={{ position: [0, 0, 5.35], fov: 38 }}
        dpr={[1, 1.15]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        fallback={<div className="scene-fallback">3D preview is unavailable on this device.</div>}
      >
        <ambientLight intensity={1.25} />
        <pointLight position={[3, 3, 4]} intensity={27} color="#41dfff" />
        <pointLight position={[-3, -1, 2]} intensity={18} color="#7860ff" />
        <pointLight position={[0, -3, -3]} intensity={9} color="#00a8ff" />
        <Stars radius={48} depth={24} count={260} factor={2.2} saturation={0.2} fade speed={0.22} />
        <Globe />
      </Canvas>
    </div>
  );
}
