'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Stars } from '@react-three/drei';
import { useRef } from 'react';
import type { Mesh } from 'three';
function Core() {
  const ref = useRef<Mesh>(null);
  useFrame((state, delta) => { if (ref.current) { ref.current.rotation.x += delta * .16; ref.current.rotation.y += delta * .24; ref.current.position.y = Math.sin(state.clock.elapsedTime * .7) * .12; } });
  return <Float speed={1.4} rotationIntensity={.5} floatIntensity={.8}><mesh ref={ref}><icosahedronGeometry args={[1.28, 12]} /><MeshDistortMaterial color="#8c5cff" emissive="#35116f" emissiveIntensity={.65} roughness={.18} metalness={.72} distort={.32} speed={2.1} /></mesh></Float>;
}
export default function Scene() {
  return <div className="scene"><Canvas camera={{ position: [0, 0, 4.6], fov: 42 }} dpr={[1, 1.5]}><ambientLight intensity={1.1}/><pointLight position={[3, 3, 4]} intensity={35} color="#00e5ff"/><pointLight position={[-3, -2, 2]} intensity={22} color="#ff3ca6"/><Stars radius={70} depth={35} count={900} factor={2.4} fade speed={.5}/><Core/><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.55}/></Canvas><div className="scene-ring"/><span className="scene-tag">INTERACTIVE OBJECT / 001</span></div>;
}
