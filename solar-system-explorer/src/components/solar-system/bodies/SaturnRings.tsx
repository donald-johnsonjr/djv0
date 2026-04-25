import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import saturnRingsFrag from "../shaders/saturn-rings.frag.glsl";

interface SaturnRingsProps {
  planetRadius: number;
}

const ringVertShader = `
varying vec2 vUv;
varying vec3 vWorldPosition;
void main() {
  vUv = uv;
  vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export function SaturnRings({ planetRadius }: SaturnRingsProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const innerRadius = planetRadius * 1.2;
  const outerRadius = planetRadius * 2.5;

  // Generate a 1D ring texture procedurally
  const ringTexture = useMemo(() => {
    const size = 256;
    const data = new Uint8Array(size * 4);
    for (let i = 0; i < size; i++) {
      const t = i / size;
      // Ring bands pattern
      const band =
        0.5 +
        0.3 * Math.sin(t * 40) +
        0.2 * Math.sin(t * 15 + 0.5) +
        0.1 * Math.sin(t * 80);
      const inner = smoothstep(0, 0.05, t);
      const outer = smoothstep(1, 0.85, t);
      const alpha = inner * outer * band;
      data[i * 4] = 210;
      data[i * 4 + 1] = 195;
      data[i * 4 + 2] = 155;
      data[i * 4 + 3] = Math.floor(alpha * 255);
    }
    const tex = new THREE.DataTexture(data, size, 1, THREE.RGBAFormat);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const uniforms = useMemo(
    () => ({
      uRingTexture: { value: ringTexture },
      uInnerRadius: { value: innerRadius },
      uOuterRadius: { value: outerRadius },
    }),
    [ringTexture, innerRadius, outerRadius]
  );

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.0001;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[innerRadius, outerRadius, 128]} />
      <shaderMaterial
        vertexShader={ringVertShader}
        fragmentShader={saturnRingsFrag}
        uniforms={uniforms}
        side={THREE.DoubleSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
