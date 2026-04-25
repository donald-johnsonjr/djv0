import { useMemo } from "react";
import * as THREE from "three";
import type { PlanetData } from "@/data/planets";
import { orbitalElementsToPosition } from "@/lib/orbitalMechanics";

interface PlanetOrbitProps {
  planet: PlanetData;
  auToUnits: number;
  color: string;
}

export function PlanetOrbit({ planet, auToUnits, color }: PlanetOrbitProps) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const steps = 128;
    for (let i = 0; i <= steps; i++) {
      // Sample over one full orbital period
      const t = (i / steps) * planet.orbitalPeriodDays * 86_400_000;
      pts.push(orbitalElementsToPosition(planet, t, auToUnits));
    }
    return pts;
  }, [planet, auToUnits]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    return geo;
  }, [points]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={0.3} depthWrite={false} />
    </line>
  );
}
