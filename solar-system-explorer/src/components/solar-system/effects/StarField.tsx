import { useMemo, useRef } from "react";
import * as THREE from "three";

const STAR_TYPES = [
  [0.6, 0.7, 1.0],  // blue-white (O/B)
  [1.0, 1.0, 1.0],  // white (A)
  [1.0, 1.0, 0.7],  // yellow-white (F)
  [1.0, 0.9, 0.5],  // yellow (G)
  [1.0, 0.6, 0.3],  // orange (K)
  [1.0, 0.3, 0.1],  // red (M)
];

interface StarFieldProps {
  count?: number;
}

export function StarField({ count = 15000 }: StarFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const R = 900000;

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = R * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = R * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = R * Math.cos(phi);

      // Weighted toward white/yellow
      const typeIdx = Math.floor(Math.pow(Math.random(), 2) * STAR_TYPES.length);
      const type = STAR_TYPES[Math.min(typeIdx, STAR_TYPES.length - 1)];
      colors[i * 3] = type[0];
      colors[i * 3 + 1] = type[1];
      colors[i * 3 + 2] = type[2];

      sizes[i] = 0.5 + Math.random() * 1.5;
    }
    return { positions, colors, sizes };
  }, [count]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={1.2}
        sizeAttenuation={false}
        vertexColors
        transparent
        opacity={0.9}
        fog={false}
      />
    </points>
  );
}
