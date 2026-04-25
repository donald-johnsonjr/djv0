import * as THREE from "three";
import type { PlanetData } from "@/data/planets";

const DEG = Math.PI / 180;

function solveKeplerEquation(M: number, e: number): number {
  let E = M;
  for (let i = 0; i < 10; i++) {
    E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  }
  return E;
}

export function orbitalElementsToPosition(
  planet: PlanetData,
  simulationTimeMs: number,
  auToUnits: number
): THREE.Vector3 {
  const tDays = simulationTimeMs / 86_400_000;
  const n = (2 * Math.PI) / planet.orbitalPeriodDays;
  const M = (planet.meanAnomalyAtEpoch * DEG + n * tDays) % (2 * Math.PI);
  const E = solveKeplerEquation(M, planet.eccentricity);

  const nu =
    2 *
    Math.atan2(
      Math.sqrt(1 + planet.eccentricity) * Math.sin(E / 2),
      Math.sqrt(1 - planet.eccentricity) * Math.cos(E / 2)
    );

  const r = planet.semiMajorAxisAU * (1 - planet.eccentricity * Math.cos(E));

  // Perifocal coordinates
  const xPeri = r * Math.cos(nu);
  const yPeri = r * Math.sin(nu);

  // Orbital element angles
  const Om = planet.longitudeOfAscendingNode * DEG;
  const w = planet.argumentOfPerihelion * DEG;
  const inc = planet.inclination * DEG;

  // Rotate to ecliptic
  const cosOm = Math.cos(Om);
  const sinOm = Math.sin(Om);
  const cosW = Math.cos(w);
  const sinW = Math.sin(w);
  const cosInc = Math.cos(inc);
  const sinInc = Math.sin(inc);

  const x =
    (cosOm * cosW - sinOm * sinW * cosInc) * xPeri +
    (-cosOm * sinW - sinOm * cosW * cosInc) * yPeri;
  const y =
    (sinOm * cosW + cosOm * sinW * cosInc) * xPeri +
    (-sinOm * sinW + cosOm * cosW * cosInc) * yPeri;
  const z = sinW * sinInc * xPeri + cosW * sinInc * yPeri;

  return new THREE.Vector3(x * auToUnits, z * auToUnits, -y * auToUnits);
}

export function moonPosition(
  parentPosition: THREE.Vector3,
  semiMajorAxisKm: number,
  orbitalPeriodDays: number,
  simulationTimeMs: number,
  auToUnits: number,
  parentRadiusKm: number
): THREE.Vector3 {
  const tDays = simulationTimeMs / 86_400_000;
  const angle = ((2 * Math.PI * tDays) / orbitalPeriodDays) % (2 * Math.PI);
  // Scale moon orbit: use AU equivalent but boost minimum clearance
  const orbitRadius = Math.max(
    (semiMajorAxisKm / 149_597_870.7) * auToUnits,
    (parentRadiusKm / 149_597_870.7) * auToUnits * 8
  );
  return new THREE.Vector3(
    parentPosition.x + orbitRadius * Math.cos(angle),
    parentPosition.y,
    parentPosition.z + orbitRadius * Math.sin(angle)
  );
}
