import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useSolarSystemStore, SCALE_CONFIG } from "@/store/solarSystemStore";
import { SUN } from "@/data/planets";

export function Sun() {
  const meshRef = useRef<THREE.Mesh>(null);
  const scaleMode = useSolarSystemStore((s) => s.scaleMode);
  const selectPlanet = useSolarSystemStore((s) => s.selectPlanet);
  const lockCameraTo = useSolarSystemStore((s) => s.lockCameraTo);
  const { auToUnits, radiusMultiplier } = SCALE_CONFIG[scaleMode];

  const textures = useTexture({ map: SUN.textures.diffuse });

  const radius = Math.max(
    (SUN.radiusKm / 149_597_870.7) * auToUnits * radiusMultiplier,
    scaleMode === "compressed" ? 3 : 0.05
  );

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  const handleClick = (e: THREE.Event) => {
    (e as unknown as { stopPropagation: () => void }).stopPropagation();
    selectPlanet("sun");
    lockCameraTo("sun");
  };

  return (
    <group>
      <pointLight position={[0, 0, 0]} intensity={3} distance={0} decay={0} color="#fff5e0" />
      <ambientLight intensity={0.05} />
      <mesh ref={meshRef} position={[0, 0, 0]} onClick={handleClick}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          map={textures.map}
          emissive="#ff9922"
          emissiveMap={textures.map}
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
