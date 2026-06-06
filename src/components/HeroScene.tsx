"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import type { Line2 } from "three/addons/lines/Line2.js";

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

type ClusterDef = {
  center: [number, number, number];
  color: string;
  nodeCount: number;
  seed: number;
};

const CLUSTERS: ClusterDef[] = [
  { center: [-1.8, 0.6, -0.5], color: "#6366f1", nodeCount: 8, seed: 1 },
  { center: [1.8, 0.8, 0.2],   color: "#06b6d4", nodeCount: 7, seed: 2 },
  { center: [0.2, -1.4, -0.3], color: "#8b5cf6", nodeCount: 9, seed: 3 },
  { center: [2.0, -0.6, 1.0],  color: "#f0abfc", nodeCount: 7, seed: 4 },
];

function generateNodes(cluster: ClusterDef): [number, number, number][] {
  const rand = seededRandom(cluster.seed);
  const nodes: [number, number, number][] = [cluster.center];
  for (let i = 1; i < cluster.nodeCount; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const r = 0.4 + rand() * 0.8;
    nodes.push([
      cluster.center[0] + r * Math.sin(phi) * Math.cos(theta),
      cluster.center[1] + r * Math.sin(phi) * Math.sin(theta),
      cluster.center[2] + r * Math.cos(phi),
    ]);
  }
  return nodes;
}

function generateIntraEdges(
  nodes: [number, number, number][],
  seed: number
): [number, number][] {
  const rand = seededRandom(seed + 100);
  const edges: [number, number][] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (rand() < 0.7) edges.push([i, j]);
    }
  }
  return edges;
}

function ClusterNode({
  position,
  color,
  isHub,
  phase,
}: {
  position: [number, number, number];
  color: string;
  isHub: boolean;
  phase: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.position.x = position[0];
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + phase) * 0.08;
    meshRef.current.position.z = position[2];
  });
  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[isHub ? 0.22 : 0.1, 12, 12]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={isHub ? 1.5 : 0.8}
      />
    </mesh>
  );
}

function ClusterGroup({
  cluster,
  clusterIndex,
}: {
  cluster: ClusterDef;
  clusterIndex: number;
}) {
  const nodes = useMemo(() => generateNodes(cluster), [cluster]);
  const edges = useMemo(
    () => generateIntraEdges(nodes, cluster.seed),
    [nodes, cluster.seed]
  );
  return (
    <group>
      {nodes.map((pos, i) => (
        <ClusterNode
          key={i}
          position={pos}
          color={cluster.color}
          isHub={i === 0}
          phase={(clusterIndex * 3 + i) * 0.7}
        />
      ))}
      {edges.map(([a, b], i) => (
        <Line
          key={i}
          points={[nodes[a], nodes[b]]}
          color={cluster.color}
          lineWidth={1}
          transparent
          opacity={0.35}
        />
      ))}
    </group>
  );
}

function PulsingBridge({
  start,
  end,
  phase,
}: {
  start: [number, number, number];
  end: [number, number, number];
  phase: number;
}) {
  const lineRef = useRef<Line2>(null);
  useFrame((state) => {
    if (!lineRef.current) return;
    const mat = lineRef.current.material;
    if (Array.isArray(mat)) return;
    mat.opacity = 0.15 + 0.3 * (Math.sin(state.clock.elapsedTime * 1.2 + phase) * 0.5 + 0.5);
  });
  return (
    <Line
      ref={lineRef}
      points={[start, end]}
      color="#c4b5fd"
      lineWidth={0.8}
      transparent
      opacity={0.25}
    />
  );
}

function BridgeEdges({
  hubNodes,
}: {
  hubNodes: [number, number, number][];
}) {
  const bridges: [[number, number, number], [number, number, number]][] = [
    [hubNodes[0], hubNodes[1]],
    [hubNodes[1], hubNodes[2]],
    [hubNodes[2], hubNodes[3]],
  ];
  return (
    <>
      {bridges.map((bridge, i) => (
        <PulsingBridge key={i} start={bridge[0]} end={bridge[1]} phase={i * 1.5} />
      ))}
    </>
  );
}

function generateParticlePositions(count: number): Float32Array {
  const rand = seededRandom(999);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = (rand() - 0.5) * 8;
    arr[i * 3 + 1] = (rand() - 0.5) * 8;
    arr[i * 3 + 2] = (rand() - 0.5) * 4;
  }
  return arr;
}

const PARTICLE_POSITIONS = generateParticlePositions(60);

function Particles() {
  const positions = PARTICLE_POSITIONS;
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
      <pointsMaterial
        size={0.05}
        color="#a5b4fc"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function GalaxyGraph() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.04;
  });
  const allNodes = useMemo(() => CLUSTERS.map(generateNodes), []);
  const hubNodes = useMemo(() => allNodes.map((nodes) => nodes[0]), [allNodes]);
  return (
    <group ref={groupRef}>
      {CLUSTERS.map((cluster, i) => (
        <ClusterGroup key={i} cluster={cluster} clusterIndex={i} />
      ))}
      <BridgeEdges hubNodes={hubNodes} />
    </group>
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
      <GalaxyGraph />
      <Particles />
    </Canvas>
  );
}
