import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { MoonData } from "@/data/planets";
import { moonPosition } from "@/lib/orbitalMechanics";
import { useSolarSystemStore, SCALE_CONFIG } from "@/store/solarSystemStore";

interface MoonProps {
  moon: MoonData;
  parentPosition: THREE.Vector3;
  parentRadiusKm: number;
}

export function Moon({ moon, parentPosition, parentRadiusKm }: MoonProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const scaleMode = useSolarSystemStore((s) => s.scaleMode);
  const simulationTime = useSolarSystemStore((s) => s.simulationTime);
  const { auToUnits, radiusMultiplier } = SCALE_CONFIG[scaleMode];

  const textures = useTexture({ map: moon.textures.diffuse });

  const position = moonPosition(
    parentPosition,
    moon.semiMajorAxisKm,
    moon.orbitalPeriodDays,
    simulationTime,
    auToUnits,
    parentRadiusKm
  );

  const radius = Math.max(
    (moon.radiusKm / 149_597_870.7) * auToUnits * radiusMultiplier,
    scaleMode === "compressed" ? 0.3 : 0.001
  );

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.copy(position);
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[radius, 16, 16]} />
      <meshStandardMaterial map={textures.map} />
    </mesh>
  );
}
