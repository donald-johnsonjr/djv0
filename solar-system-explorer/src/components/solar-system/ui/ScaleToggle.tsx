import { useSolarSystemStore } from "@/store/solarSystemStore";

export function ScaleToggle() {
  const scaleMode = useSolarSystemStore((s) => s.scaleMode);
  const toggleScaleMode = useSolarSystemStore((s) => s.toggleScaleMode);

  return (
    <button
      onClick={toggleScaleMode}
      className="pointer-events-auto bg-black/60 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white hover:bg-white/10 transition-colors"
      title="Toggle scale mode"
    >
      {scaleMode === "compressed" ? "🔭 Compressed" : "📐 Realistic"}
    </button>
  );
}
