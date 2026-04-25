import { PlanetSelector } from "./PlanetSelector";
import { PlanetInfoCard } from "./PlanetInfoCard";
import { ControlsHelp } from "./ControlsHelp";
import { ScaleToggle } from "./ScaleToggle";
import { OrbitToggle } from "./OrbitToggle";
import { useSolarSystemStore } from "@/store/solarSystemStore";

export function HUD() {
  const freeCameraMode = useSolarSystemStore((s) => s.freeCameraMode);
  const cameraMode = useSolarSystemStore((s) => s.cameraMode);

  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
      {/* Top controls bar */}
      <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-auto">
        <div className="text-white font-bold text-sm tracking-widest uppercase opacity-70">
          Solar System
        </div>
        {cameraMode !== "FREE" && (
          <button
            onClick={freeCameraMode}
            className="ml-2 bg-black/60 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white hover:bg-white/10 transition-colors"
          >
            ← Free Camera
          </button>
        )}
      </div>

      {/* Top right toggles */}
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <OrbitToggle />
        <ScaleToggle />
      </div>

      {/* Controls hint */}
      <ControlsHelp />

      {/* Planet info card */}
      <PlanetInfoCard />

      {/* Planet selector bottom bar */}
      <PlanetSelector />
    </div>
  );
}
