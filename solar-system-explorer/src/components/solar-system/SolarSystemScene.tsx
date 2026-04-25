import { useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { PLANETS } from "@/data/planets";
import { useSolarSystemStore } from "@/store/solarSystemStore";
import { Sun } from "./bodies/Sun";
import { Planet } from "./bodies/Planet";
import { StarField } from "./effects/StarField";
import { CameraController } from "./camera/CameraController";

export function SolarSystemScene() {
  const tickSimulation = useSolarSystemStore((s) => s.tickSimulation);
  const qualityTier = useSolarSystemStore((s) => s.qualityTier);

  useFrame((_, delta) => {
    tickSimulation(delta * 1000);
  });

  const starCount =
    qualityTier === "high" ? 15000 : qualityTier === "medium" ? 8000 : 4000;

  return (
    <>
      <StarField count={starCount} />
      <Sun />
      {PLANETS.map((planet) => (
        <Planet key={planet.id} data={planet} />
      ))}
      <CameraController />
      <EffectComposer>
        <Bloom
          intensity={1.5}
          luminanceThreshold={0.9}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}
