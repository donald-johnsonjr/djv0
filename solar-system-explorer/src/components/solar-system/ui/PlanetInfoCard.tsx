import { X, ArrowLeft } from "lucide-react";
import { useSolarSystemStore } from "@/store/solarSystemStore";
import { PLANETS, SUN } from "@/data/planets";

export function PlanetInfoCard() {
  const selectedPlanetId = useSolarSystemStore((s) => s.selectedPlanetId);
  const showInfoCard = useSolarSystemStore((s) => s.showInfoCard);
  const selectPlanet = useSolarSystemStore((s) => s.selectPlanet);
  const freeCameraMode = useSolarSystemStore((s) => s.freeCameraMode);

  if (!showInfoCard || !selectedPlanetId) return null;

  const isSun = selectedPlanetId === "sun";
  const planet = isSun ? null : PLANETS.find((p) => p.id === selectedPlanetId);

  const handleClose = () => {
    selectPlanet(null);
    freeCameraMode();
  };

  if (isSun) {
    return (
      <div className="absolute bottom-20 left-4 right-4 md:left-auto md:right-4 md:w-80 pointer-events-auto">
        <div className="bg-black/80 backdrop-blur-md border border-yellow-500/30 rounded-2xl p-4 text-white">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="text-xs text-yellow-400 tracking-widest uppercase mb-0.5">Star</div>
              <div className="text-2xl font-bold">{SUN.name}</div>
            </div>
            <button onClick={handleClose} className="text-gray-400 hover:text-white transition-colors mt-1">
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
            <div><span className="text-gray-500">Diameter</span><br />{SUN.info.diameter}</div>
            <div><span className="text-gray-500">Surface Temp</span><br />{SUN.info.surfaceTemp}</div>
            <div><span className="text-gray-500">Mass</span><br />{SUN.info.mass}</div>
            <div><span className="text-gray-500">Age</span><br />{SUN.info.age}</div>
          </div>
          <div className="mt-3 text-xs text-gray-400 leading-relaxed border-t border-white/5 pt-3">
            {SUN.info.funFact}
          </div>
          <button onClick={handleClose} className="mt-3 flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={12} /> Back to Solar System
          </button>
        </div>
      </div>
    );
  }

  if (!planet) return null;

  return (
    <div className="absolute bottom-20 left-4 right-4 md:left-auto md:right-4 md:w-80 pointer-events-auto">
      <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-white">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-xs tracking-widest uppercase mb-0.5" style={{ color: planet.orbitColor }}>
              Planet {planet.hasRings ? "· Ringed" : ""}
            </div>
            <div className="text-2xl font-bold">{planet.name}</div>
          </div>
          <button onClick={handleClose} className="text-gray-400 hover:text-white transition-colors mt-1">
            <X size={18} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
          <div><span className="text-gray-500">Distance</span><br />{planet.info.distanceFromSun}</div>
          <div><span className="text-gray-500">Diameter</span><br />{planet.info.diameter}</div>
          <div><span className="text-gray-500">Day Length</span><br />{planet.info.dayLength}</div>
          <div><span className="text-gray-500">Year Length</span><br />{planet.info.yearLength}</div>
          <div><span className="text-gray-500">Temperature</span><br />{planet.info.meanTemp}</div>
          <div><span className="text-gray-500">Moons</span><br />{planet.info.moonsCount}</div>
        </div>
        <div className="mt-3 text-xs text-gray-400 leading-relaxed border-t border-white/5 pt-3">
          {planet.info.funFact}
        </div>
        <button onClick={handleClose} className="mt-3 flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={12} /> Back to Solar System
        </button>
      </div>
    </div>
  );
}
