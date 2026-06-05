"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Torus, Float } from "@react-three/drei";
import * as THREE from "three";

function FloatingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <Sphere ref={meshRef} args={[1.4, 64, 64]}>
        <MeshDistortMaterial
          color="#6366F1"
          attach="material"
          distort={0.45}
          speed={2}
          roughness={0.3}
          metalness={0.2}
        />
      </Sphere>
    </Float>
  );
}

function OrbitingRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.1;
  });
  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[2.2, 0.04, 16, 100]} />
      <meshStandardMaterial color="#818cf8" opacity={0.6} transparent />
    </mesh>
  );
}

function SmallRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    ringRef.current.rotation.x = Math.PI / 3 + state.clock.elapsedTime * 0.2;
  });
  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[1.7, 0.025, 16, 100]} />
      <meshStandardMaterial color="#c7d2fe" opacity={0.5} transparent />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
        <pointLight position={[-4, 3, 3]} intensity={1.5} color="#a5b4fc" />
        <pointLight position={[4, -3, 2]} intensity={1.2} color="#818cf8" />
        <FloatingSphere />
        <OrbitingRing />
        <SmallRing />
      </Canvas>
    </div>
  );
}
