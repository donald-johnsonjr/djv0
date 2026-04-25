import { useRef } from "react";
import * as THREE from "three";
import atmosphereVert from "../shaders/atmosphere.vert.glsl";
import atmosphereFrag from "../shaders/atmosphere.frag.glsl";

interface AtmosphereShellProps {
  radius: number;
  color: string;
  intensity: number;
}

export function AtmosphereShell({ radius, color, intensity }: AtmosphereShellProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = {
    uAtmosphereColor: { value: new THREE.Color(color) },
    uAtmosphereIntensity: { value: intensity },
  };

  return (
    <mesh>
      <sphereGeometry args={[radius * 1.025, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={atmosphereVert}
        fragmentShader={atmosphereFrag}
        uniforms={uniforms}
        side={THREE.BackSide}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}
