"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function GlassCrystal({
  position,
  scale,
  speed,
  color,
}: {
  position: [number, number, number];
  scale: number;
  speed: number;
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.4;
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.6;
  });
  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.05}
          roughness={0.02}
          iridescence={1}
          iridescenceIOR={1.5}
          iridescenceThicknessRange={[200, 1200]}
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

function Particles() {
  const count = 60;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return arr;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#a5b4fc" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function WireRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.x = state.clock.elapsedTime * 0.2;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.08;
  });
  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[2.5, 0.012, 2, 120]} />
      <meshBasicMaterial color="#818cf8" transparent opacity={0.45} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 4, 4]} intensity={2} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={2} color="#818cf8" />
      <pointLight position={[4, -3, 2]} intensity={1.5} color="#06b6d4" />
      <pointLight position={[0, 3, -2]} intensity={1} color="#f0abfc" />

      <GlassCrystal position={[0, 0, 0]} scale={1.6} speed={0.5} color="#6366f1" />
      <GlassCrystal position={[2.1, 0.8, -1]} scale={0.7} speed={0.8} color="#8b5cf6" />
      <GlassCrystal position={[-2, -0.6, -0.5]} scale={0.55} speed={1.1} color="#06b6d4" />
      <GlassCrystal position={[1.2, -1.8, 0.5]} scale={0.4} speed={1.4} color="#a5b4fc" />

      <WireRing />
      <Particles />
    </Canvas>
  );
}
