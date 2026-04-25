import { useSolarSystemStore } from "@/store/solarSystemStore";
import { PLANETS, SUN } from "@/data/planets";

const PLANET_COLORS: Record<string, string> = {
  sun: "#ff9922",
  mercury: "#b0b0b0",
  venus: "#e8c97a",
  earth: "#4fa3e0",
  mars: "#c1440e",
  jupiter: "#c88b3a",
  saturn: "#e4d191",
  uranus: "#7de8e8",
  neptune: "#4b70dd",
  pluto: "#c8a882",
};

const ALL_BODIES = [
  { id: "sun", name: "Sun" },
  ...PLANETS.map((p) => ({ id: p.id, name: p.name })),
];

export function PlanetSelector() {
  const selectedPlanetId = useSolarSystemStore((s) => s.selectedPlanetId);
  const selectPlanet = useSolarSystemStore((s) => s.selectPlanet);
  const lockCameraTo = useSolarSystemStore((s) => s.lockCameraTo);
  const freeCameraMode = useSolarSystemStore((s) => s.freeCameraMode);

  const handleSelect = (id: string) => {
    if (selectedPlanetId === id) {
      selectPlanet(null);
      freeCameraMode();
    } else {
      selectPlanet(id);
      lockCameraTo(id);
    }
  };

  return (
    <div className="absolute bottom-4 left-0 right-0 pointer-events-auto">
      <div className="flex items-center gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide">
        {ALL_BODIES.map((body) => (
          <button
            key={body.id}
            onClick={() => handleSelect(body.id)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
              selectedPlanetId === body.id
                ? "bg-white text-black border-white scale-105"
                : "bg-black/50 backdrop-blur-sm text-white border-white/10 hover:border-white/30"
            }`}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: PLANET_COLORS[body.id] || "#ffffff" }}
            />
            {body.name}
          </button>
        ))}
      </div>
    </div>
  );
}
