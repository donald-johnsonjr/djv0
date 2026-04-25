import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useSolarSystemStore, SCALE_CONFIG } from "@/store/solarSystemStore";
import { orbitalElementsToPosition } from "@/lib/orbitalMechanics";
import { PLANETS, SUN } from "@/data/planets";

export function CameraController() {
  const orbitRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  const cameraMode = useSolarSystemStore((s) => s.cameraMode);
  const lockedPlanetId = useSolarSystemStore((s) => s.lockedPlanetId);
  const transitionTarget = useSolarSystemStore((s) => s.transitionTarget);
  const simulationTime = useSolarSystemStore((s) => s.simulationTime);
  const scaleMode = useSolarSystemStore((s) => s.scaleMode);
  const finishTransition = useSolarSystemStore((s) => s.finishTransition);
  const { auToUnits, radiusMultiplier } = SCALE_CONFIG[scaleMode];

  const getPlanetPosition = (id: string): { pos: THREE.Vector3; radius: number } => {
    if (id === "sun") {
      const sunR = Math.max((696340 / 149_597_870.7) * auToUnits * radiusMultiplier, scaleMode === "compressed" ? 3 : 0.05);
      return { pos: new THREE.Vector3(0, 0, 0), radius: sunR };
    }
    const planet = PLANETS.find((p) => p.id === id);
    if (!planet) return { pos: new THREE.Vector3(0, 0, 0), radius: 1 };
    const pos = orbitalElementsToPosition(planet, simulationTime, auToUnits);
    const radius = Math.max(
      (planet.radiusKm / 149_597_870.7) * auToUnits * radiusMultiplier,
      scaleMode === "compressed" ? 0.15 : 0.0001
    );
    return { pos, radius };
  };

  // Set initial camera position
  useEffect(() => {
    camera.position.set(0, 60, 120);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame((_, delta) => {
    if (cameraMode === "TRANSITION" && transitionTarget) {
      const { pos, radius } = getPlanetPosition(transitionTarget);
      const targetPos = pos.clone().add(new THREE.Vector3(0, radius * 3, radius * 6));
      camera.position.lerp(targetPos, delta * 1.5);

      if (orbitRef.current) {
        orbitRef.current.target.lerp(pos, delta * 3);
        orbitRef.current.update();
      }

      if (camera.position.distanceTo(targetPos) < 0.5) {
        finishTransition();
      }
    } else if (cameraMode === "PLANET_LOCK" && lockedPlanetId) {
      const { pos } = getPlanetPosition(lockedPlanetId);
      if (orbitRef.current) {
        orbitRef.current.target.lerp(pos, delta * 5);
        orbitRef.current.update();
      }
    }
  });

  return (
    <OrbitControls
      ref={orbitRef}
      enableDamping
      dampingFactor={0.05}
      minDistance={0.5}
      maxDistance={500000}
      enablePan={cameraMode === "FREE"}
      zoomSpeed={1.5}
    />
  );
}
