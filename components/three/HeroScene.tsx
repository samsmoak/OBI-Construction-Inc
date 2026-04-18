"use client";
import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function WireCluster() {
  const group = React.useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.06;
    group.current.rotation.x += delta * 0.015;
  });

  const frames = [];
  for (let i = 0; i < 6; i++) {
    const scale = 1 + i * 0.55;
    frames.push(
      <mesh key={`f-${i}`} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial
          color="#C9A84C"
          wireframe
          transparent
          opacity={0.18 - i * 0.02}
        />
      </mesh>,
    );
  }

  return (
    <group ref={group}>
      {frames}
      <Float speed={1.2} floatIntensity={1.2} rotationIntensity={0.4}>
        <mesh>
          <icosahedronGeometry args={[1.3, 1]} />
          <meshBasicMaterial
            color="#E8C97A"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      </Float>
      <Float speed={0.8} floatIntensity={2} rotationIntensity={0.2}>
        <mesh position={[2.2, 1.2, -1]}>
          <octahedronGeometry args={[0.7, 0]} />
          <meshBasicMaterial color="#C9A84C" wireframe transparent opacity={0.5} />
        </mesh>
      </Float>
      <Float speed={1.4} floatIntensity={1.6} rotationIntensity={0.3}>
        <mesh position={[-2.4, -1.1, 1]}>
          <tetrahedronGeometry args={[0.9, 0]} />
          <meshBasicMaterial color="#C9A84C" wireframe transparent opacity={0.45} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 9], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.5} />
      <WireCluster />
    </Canvas>
  );
}
