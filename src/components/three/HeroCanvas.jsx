"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ShapeCluster = () => {
  const group = useRef(null);
  const solid = useRef(null);
  const ring = useRef(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { pointer } = state;
    const damping = 1 - Math.pow(0.001, delta);

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.42,
      damping
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -pointer.y * 0.26,
      damping
    );

    if (solid.current) {
      solid.current.rotation.y += delta * 0.16;
      solid.current.rotation.z += delta * 0.04;
    }
    if (ring.current) {
      ring.current.rotation.z += delta * 0.1;
    }
  });

  const satellites = useMemo(
    () => [
      { position: [2.05, 0.85, 0.4], radius: 0.16, color: "#c0653c" },
      { position: [-1.95, -1.15, 0.7], radius: 0.11, color: "#8fb3d9" },
      { position: [1.35, -1.85, -0.5], radius: 0.08, color: "#74d6b7" },
    ],
    []
  );

  return (
    <group ref={group}>
      <mesh ref={solid} position={[0, 0, 0]} castShadow>
        <icosahedronGeometry args={[1.32, 0]} />
        <meshStandardMaterial
          color="#9fd2c1"
          roughness={0.32}
          metalness={0.55}
          flatShading
        />
      </mesh>

      <mesh ref={ring} rotation={[1.42, 0.32, 0]}>
        <torusGeometry args={[2.02, 0.012, 12, 128]} />
        <meshBasicMaterial color="#1c6b57" transparent opacity={0.5} />
      </mesh>

      <mesh rotation={[0.9, 0.6, 0.2]}>
        <torusGeometry args={[2.42, 0.006, 10, 128]} />
        <meshBasicMaterial color="#c0653c" transparent opacity={0.38} />
      </mesh>

      {satellites.map((satellite, index) => (
        <mesh key={index} position={satellite.position}>
          <sphereGeometry args={[satellite.radius, 24, 24]} />
          <meshStandardMaterial
            color={satellite.color}
            roughness={0.25}
            metalness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
};

const HeroCanvas = () => {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
      resize={{ scroll: false }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#c0653c" distance={12} />
      <pointLight position={[3, -3, -2]} intensity={10} color="#74d6b7" distance={10} />
      <ShapeCluster />
    </Canvas>
  );
};

export default HeroCanvas;
