import { useSolarSystemStore } from "@/store/solarSystemStore";

export function OrbitToggle() {
  const showOrbits = useSolarSystemStore((s) => s.showOrbits);
  const toggleOrbits = useSolarSystemStore((s) => s.toggleOrbits);

  return (
    <button
      onClick={toggleOrbits}
      className="pointer-events-auto bg-black/60 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white hover:bg-white/10 transition-colors"
      title="Toggle orbit lines"
    >
      {showOrbits ? "⚪ Orbits" : "⬛ Orbits"}
    </button>
  );
}
