"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

import * as THREE from "three";

// We use math-random for simple deterministic randoms or just Math.random. 
// Since we don't have 'math-random' package installed, let's just use standard Math.random.
function generatePoints(count: number, radius: number) {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos(Math.random() * 2 - 1);
    const r = Math.cbrt(Math.random()) * radius;

    points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    points[i * 3 + 2] = r * Math.cos(phi);
  }
  return points;
}

function StarField() {
  const ref = useRef<THREE.Points>(null);
  const sphere = generatePoints(3000, 10);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 30;
      ref.current.rotation.y -= delta / 40;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#e25531ff" // primary-ish color
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

export function CanvasBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 h-screen w-screen bg-transparent">
      <Canvas camera={{ position: [0, 0, 5] }}>

        <StarField />
        <ambientLight intensity={0.5} />
      </Canvas>
    </div>
  );
}
