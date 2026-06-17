"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, type ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { Line2 } from "three/addons/lines/Line2.js";
import {
  portfolioGraphNodes,
  type PortfolioGraphNode,
  type PortfolioGraphNodeId,
} from "@/data/portfolioGraph";

type HeroSceneProps = {
  activeNodeId?: PortfolioGraphNodeId;
  onNodeActivate?: (id: PortfolioGraphNodeId) => void;
};

type SceneNode = {
  position: [number, number, number];
  phase: number;
};

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function generateNodes(cluster: PortfolioGraphNode): SceneNode[] {
  const rand = seededRandom(cluster.seed);
  const nodes: SceneNode[] = [{ position: cluster.center, phase: rand() * Math.PI * 2 }];

  for (let i = 1; i < cluster.nodeCount; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const r = 0.35 + rand() * 0.78;

    nodes.push({
      position: [
        cluster.center[0] + r * Math.sin(phi) * Math.cos(theta),
        cluster.center[1] + r * Math.sin(phi) * Math.sin(theta),
        cluster.center[2] + r * Math.cos(phi),
      ],
      phase: rand() * Math.PI * 2,
    });
  }

  return nodes;
}

function generateIntraEdges(nodes: SceneNode[], seed: number): [number, number][] {
  const rand = seededRandom(seed + 100);
  const edges: [number, number][] = [];

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (i === 0 || rand() < 0.48) edges.push([i, j]);
    }
  }

  return edges;
}

function setPointerCursor(enabled: boolean) {
  if (typeof document === "undefined") return;
  document.body.style.cursor = enabled ? "pointer" : "";
}

function ClusterNode({
  node,
  color,
  isHub,
  isActive,
  isHovered,
  onPointerOver,
  onPointerOut,
  onClick,
}: {
  node: SceneNode;
  color: string;
  isHub: boolean;
  isActive: boolean;
  isHovered: boolean;
  onPointerOver: (event: ThreeEvent<PointerEvent>) => void;
  onPointerOut: (event: ThreeEvent<PointerEvent>) => void;
  onClick: (event: ThreeEvent<MouseEvent>) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;

    const lift = Math.sin(state.clock.elapsedTime * 0.9 + node.phase) * 0.08;
    const targetScale = (isHub ? 1.55 : 1) * (isActive ? 1.24 : isHovered ? 1.12 : 1);

    meshRef.current.position.set(node.position[0], node.position[1] + lift, node.position[2]);
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.12)
    );
  });

  return (
    <mesh
      ref={meshRef}
      position={node.position}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      onClick={onClick}
    >
      <sphereGeometry args={[isHub ? 0.18 : 0.095, 18, 18]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={isActive ? 1.9 : isHovered ? 1.35 : isHub ? 1.1 : 0.7}
        roughness={0.32}
        metalness={0.08}
      />
    </mesh>
  );
}

function ClusterLabel({
  cluster,
  visible,
}: {
  cluster: PortfolioGraphNode;
  visible: boolean;
}) {
  if (!visible) return null;
  const inwardX = cluster.center[0] < -1 ? 0.65 : cluster.center[0] > 1 ? -0.55 : 0;

  return (
    <Html
      center
      distanceFactor={8.6}
      position={[cluster.center[0] + inwardX, cluster.center[1] + 0.78, cluster.center[2]]}
      zIndexRange={[20, 0]}
    >
      <div
        className="w-36 rounded-lg border border-white/70 bg-white/85 px-3 py-2 text-center shadow-lg backdrop-blur-md"
        style={{ boxShadow: `0 18px 42px ${cluster.color}24` }}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
          {cluster.eyebrow}
        </p>
        <p className="mt-0.5 text-sm font-bold text-gray-900">{cluster.label}</p>
      </div>
    </Html>
  );
}

function ClusterGroup({
  cluster,
  activeNodeId,
  hoveredNodeId,
  setHoveredNodeId,
  onNodeActivate,
}: {
  cluster: PortfolioGraphNode;
  activeNodeId?: PortfolioGraphNodeId;
  hoveredNodeId: PortfolioGraphNodeId | null;
  setHoveredNodeId: (id: PortfolioGraphNodeId | null) => void;
  onNodeActivate?: (id: PortfolioGraphNodeId) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const nodes = useMemo(() => generateNodes(cluster), [cluster]);
  const edges = useMemo(() => generateIntraEdges(nodes, cluster.seed), [nodes, cluster.seed]);
  const isActive = activeNodeId === cluster.id;
  const isHovered = hoveredNodeId === cluster.id;

  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.08 : isHovered ? 1.04 : 1;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.08)
    );
  });

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHoveredNodeId(cluster.id);
    setPointerCursor(true);
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHoveredNodeId(null);
    setPointerCursor(false);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onNodeActivate?.(cluster.id);
  };

  return (
    <group ref={groupRef}>
      {edges.map(([a, b], i) => (
        <Line
          key={`${cluster.id}-edge-${i}`}
          points={[nodes[a].position, nodes[b].position]}
          color={cluster.color}
          lineWidth={isActive || isHovered ? 1.2 : 0.75}
          transparent
          opacity={isActive ? 0.58 : isHovered ? 0.44 : 0.26}
        />
      ))}

      {nodes.map((node, i) => (
        <ClusterNode
          key={`${cluster.id}-node-${i}`}
          node={node}
          color={cluster.color}
          isHub={i === 0}
          isActive={isActive}
          isHovered={isHovered}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        />
      ))}

      <ClusterLabel cluster={cluster} visible={isActive || isHovered} />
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
    const material = lineRef.current.material;
    if (Array.isArray(material)) return;

    material.opacity =
      0.18 + 0.32 * (Math.sin(state.clock.elapsedTime * 1.25 + phase) * 0.5 + 0.5);
  });

  return (
    <Line
      ref={lineRef}
      points={[start, end]}
      color="#64748b"
      lineWidth={0.85}
      transparent
      opacity={0.32}
    />
  );
}

function SignalPacket({
  start,
  end,
  color,
  phase,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  phase: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const startVec = useMemo(() => new THREE.Vector3(...start), [start]);
  const endVec = useMemo(() => new THREE.Vector3(...end), [end]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const progress = (state.clock.elapsedTime * 0.18 + phase) % 1;
    meshRef.current.position.lerpVectors(startVec, endVec, progress);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.7} />
    </mesh>
  );
}

function BridgeEdges({ hubNodes }: { hubNodes: [number, number, number][] }) {
  const bridges: {
    start: [number, number, number];
    end: [number, number, number];
    color: string;
  }[] = [
    { start: hubNodes[0], end: hubNodes[1], color: "#06b6d4" },
    { start: hubNodes[0], end: hubNodes[2], color: "#10b981" },
    { start: hubNodes[1], end: hubNodes[3], color: "#f59e0b" },
    { start: hubNodes[2], end: hubNodes[3], color: "#a855f7" },
  ];

  return (
    <>
      {bridges.map((bridge, i) => (
        <group key={`bridge-${i}`}>
          <PulsingBridge start={bridge.start} end={bridge.end} phase={i * 1.4} />
          <SignalPacket
            start={bridge.start}
            end={bridge.end}
            color={bridge.color}
            phase={i * 0.19}
          />
        </group>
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

const PARTICLE_POSITIONS = generateParticlePositions(82);

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.045;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[PARTICLE_POSITIONS, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#94a3b8"
        transparent
        opacity={0.58}
        sizeAttenuation
      />
    </points>
  );
}

function GalaxyGraph({ activeNodeId, onNodeActivate }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const aspect = useThree((state) => state.size.width / state.size.height);
  const sceneScale = aspect < 0.9 ? 0.68 : 0.82;
  const [hoveredNodeId, setHoveredNodeId] = useState<PortfolioGraphNodeId | null>(null);
  const allNodes = useMemo(() => portfolioGraphNodes.map(generateNodes), []);
  const hubNodes = useMemo(
    () => allNodes.map((nodes) => nodes[0].position),
    [allNodes]
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const focused = Boolean(activeNodeId || hoveredNodeId);
    groupRef.current.rotation.y += delta * (focused ? 0.035 : 0.055);
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.16) * 0.08;
  });

  return (
    <group ref={groupRef} scale={sceneScale}>
      {portfolioGraphNodes.map((cluster) => (
        <ClusterGroup
          key={cluster.id}
          cluster={cluster}
          activeNodeId={activeNodeId}
          hoveredNodeId={hoveredNodeId}
          setHoveredNodeId={setHoveredNodeId}
          onNodeActivate={onNodeActivate}
        />
      ))}
      <BridgeEdges hubNodes={hubNodes} />
    </group>
  );
}

export default function HeroScene({ activeNodeId, onNodeActivate }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.4], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.6]}
      style={{ background: "transparent" }}
      onPointerMissed={() => setPointerCursor(false)}
    >
      <ambientLight intensity={1.35} />
      <directionalLight position={[4, 4, 4]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={2} color="#818cf8" />
      <pointLight position={[4, -3, 2]} intensity={1.7} color="#22d3ee" />
      <pointLight position={[0, 3, -2]} intensity={1.25} color="#f59e0b" />
      <GalaxyGraph activeNodeId={activeNodeId} onNodeActivate={onNodeActivate} />
      <Particles />
      <OrbitControls
        enableDamping
        enablePan={false}
        enableZoom={false}
        rotateSpeed={0.55}
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
