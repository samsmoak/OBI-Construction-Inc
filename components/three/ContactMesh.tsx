"use client";
import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingKnot() {
  const mesh = React.useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.1;
    mesh.current.rotation.y += delta * 0.15;
  });
  return (
    <mesh ref={mesh}>
      <torusKnotGeometry args={[1.1, 0.28, 180, 20]} />
      <meshBasicMaterial color="#C9A84C" wireframe transparent opacity={0.4} />
    </mesh>
  );
}

export default function ContactMesh() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.4} />
      <FloatingKnot />
    </Canvas>
  );
}
