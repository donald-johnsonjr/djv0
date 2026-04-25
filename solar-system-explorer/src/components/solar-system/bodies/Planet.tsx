import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { PlanetData } from "@/data/planets";
import { orbitalElementsToPosition } from "@/lib/orbitalMechanics";
import { useSolarSystemStore, SCALE_CONFIG } from "@/store/solarSystemStore";
import { AtmosphereShell } from "../effects/AtmosphereShell";
import { SaturnRings } from "./SaturnRings";
import { Moon } from "./Moon";
import { PlanetOrbit } from "./PlanetOrbit";

interface PlanetProps {
  data: PlanetData;
}

const TEXTURE_PATHS: Record<string, Record<string, string>> = {};

export function Planet({ data }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const positionRef = useRef(new THREE.Vector3());

  const { camera } = useThree();
  const scaleMode = useSolarSystemStore((s) => s.scaleMode);
  const simulationTime = useSolarSystemStore((s) => s.simulationTime);
  const showOrbits = useSolarSystemStore((s) => s.showOrbits);
  const qualityTier = useSolarSystemStore((s) => s.qualityTier);
  const selectPlanet = useSolarSystemStore((s) => s.selectPlanet);
  const lockCameraTo = useSolarSystemStore((s) => s.lockCameraTo);

  const { auToUnits, radiusMultiplier } = SCALE_CONFIG[scaleMode];

  const texturePaths = useMemo(() => {
    const paths: Record<string, string> = { map: data.textures.diffuse };
    if (data.textures.normal) paths.normalMap = data.textures.normal;
    if (data.textures.specular) paths.roughnessMap = data.textures.specular;
    return paths;
  }, [data.textures]);

  const textures = useTexture(texturePaths);

  const planetRadius = Math.max(
    (data.radiusKm / 149_597_870.7) * auToUnits * radiusMultiplier,
    scaleMode === "compressed" ? 0.15 : 0.0001
  );

  // LOD: segment count based on distance
  const getSegments = (dist: number) => {
    if (qualityTier === "low") return 16;
    if (dist < 50) return 64;
    if (dist < 200) return 32;
    return 16;
  };

  useFrame(() => {
    const pos = orbitalElementsToPosition(data, simulationTime, auToUnits);
    positionRef.current.copy(pos);

    if (groupRef.current) {
      groupRef.current.position.copy(pos);
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005 / Math.max(data.rotationPeriodHours / 24, 0.1);
    }
  });

  const handleClick = (e: THREE.Event) => {
    (e as unknown as { stopPropagation: () => void }).stopPropagation();
    selectPlanet(data.id);
    lockCameraTo(data.id);
  };

  const distToCamera = positionRef.current.distanceTo(camera.position);
  const segments = getSegments(distToCamera);

  return (
    <>
      {showOrbits && (
        <PlanetOrbit planet={data} auToUnits={auToUnits} color={data.orbitColor} />
      )}
      <group ref={groupRef}>
        <mesh ref={meshRef} rotation={[data.axialTilt * (Math.PI / 180), 0, 0]} onClick={handleClick}>
          <sphereGeometry args={[planetRadius, segments, segments]} />
          <meshStandardMaterial
            map={textures.map}
            normalMap={"normalMap" in textures ? (textures as Record<string, THREE.Texture>).normalMap : undefined}
            roughnessMap={"roughnessMap" in textures ? (textures as Record<string, THREE.Texture>).roughnessMap : undefined}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>

        {data.atmosphereColor && (
          <AtmosphereShell
            radius={planetRadius}
            color={data.atmosphereColor}
            intensity={data.atmosphereIntensity}
          />
        )}

        {data.hasRings && <SaturnRings planetRadius={planetRadius} />}

        {data.moons.map((moon) => (
          <Moon
            key={moon.id}
            moon={moon}
            parentPosition={positionRef.current}
            parentRadiusKm={data.radiusKm}
          />
        ))}
      </group>
    </>
  );
}
