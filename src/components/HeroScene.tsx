"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  Sparkles,
  AdaptiveDpr,
} from "@react-three/drei";
import * as THREE from "three";

function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += dt * 0.12;
    mesh.current.rotation.x += dt * 0.05;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.1}>
      <mesh ref={mesh} scale={1.55}>
        <icosahedronGeometry args={[1, 24]} />
        <MeshDistortMaterial
          color="#5b3fd6"
          emissive="#24115e"
          emissiveIntensity={0.5}
          roughness={0.14}
          metalness={0.72}
          distort={0.38}
          speed={1.6}
          envMapIntensity={1.6}
        />
      </mesh>
    </Float>
  );
}

function Rings() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.z = t * 0.08;
    group.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.08;
  });
  return (
    <group ref={group}>
      <mesh>
        <torusGeometry args={[2.55, 0.012, 16, 200]} />
        <meshStandardMaterial color="#c4b5fd" emissive="#8b5cf6" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      <mesh rotation={[0.35, 0.2, 0]}>
        <torusGeometry args={[3.05, 0.006, 16, 220]} />
        <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>
      <mesh rotation={[-0.5, 0.1, 0.4]}>
        <torusGeometry args={[3.6, 0.004, 16, 240]} />
        <meshStandardMaterial color="#e9c46a" emissive="#e9c46a" emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Satellites() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.25;
  });
  const items: [number, number, number, string, number][] = [
    [2.6, 0.6, 0, "#a78bfa", 0.16],
    [-2.3, -0.9, 1.2, "#67e8f9", 0.12],
    [0.4, 1.5, -2.4, "#e9c46a", 0.09],
    [-1.2, 1.1, 2.2, "#f0abfc", 0.07],
  ];
  return (
    <group ref={group}>
      {items.map(([x, y, z, c, s], i) => (
        <Float key={i} speed={2 + i} floatIntensity={1.5}>
          <mesh position={[x, y, z]} scale={s}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={c} metalness={0.6} roughness={0.15} emissive={c} emissiveIntensity={0.6} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/** Eases the camera toward the pointer for a subtle parallax. */
function Rig() {
  useFrame((state) => {
    const { pointer, camera } = state;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.9, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.6, 0.04);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <AdaptiveDpr pixelated={false} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 5]} intensity={1.4} color="#c4b5fd" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#22d3ee" />
      <Core />
      <Rings />
      <Satellites />
      <Sparkles count={90} scale={[11, 7, 6]} size={2.2} speed={0.35} opacity={0.6} color="#c4b5fd" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} color="#8b5cf6" position={[-5, 2, -2]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={3} color="#22d3ee" position={[5, -1, 1]} scale={[5, 3, 1]} />
        <Lightformer form="ring" intensity={3} color="#e9c46a" position={[0, 5, 3]} scale={3} />
        <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[0, 0, 6]} scale={[8, 2, 1]} />
      </Environment>
      <Rig />
    </Canvas>
  );
}
