import { X } from "lucide-react";
import { useSolarSystemStore } from "@/store/solarSystemStore";

export function ControlsHelp() {
  const showHelp = useSolarSystemStore((s) => s.showHelp);
  const dismissHelp = useSolarSystemStore((s) => s.dismissHelp);

  if (!showHelp) return null;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-auto">
      <div className="bg-black/70 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3 text-white text-sm flex items-center gap-6">
        <div className="flex gap-4 text-xs text-gray-300">
          <span>
            <span className="bg-white/10 rounded px-1.5 py-0.5 mr-1 font-mono text-white">drag</span>
            Orbit
          </span>
          <span>
            <span className="bg-white/10 rounded px-1.5 py-0.5 mr-1 font-mono text-white">scroll</span>
            Zoom
          </span>
          <span>
            <span className="bg-white/10 rounded px-1.5 py-0.5 mr-1 font-mono text-white">tap</span>
            Select
          </span>
        </div>
        <button
          onClick={dismissHelp}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
