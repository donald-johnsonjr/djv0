import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useAdaptiveQuality } from "@/hooks/useAdaptiveQuality";
import { useSolarSystemStore } from "@/store/solarSystemStore";
import { SolarSystemScene } from "./SolarSystemScene";
import { HUD } from "./ui/HUD";
import { LoadingScreen } from "./ui/LoadingScreen";

function CanvasInner() {
  return (
    <Suspense fallback={null}>
      <SolarSystemScene />
    </Suspense>
  );
}

export function SolarSystemApp() {
  const { pixelRatio } = useAdaptiveQuality();
  const pixelRatioFromStore = useSolarSystemStore((s) => s.pixelRatio);

  // Prevent scroll bounce on mobile
  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, []);

  // Handle WebGL context loss
  const handleContextLost = (e: Event) => {
    e.preventDefault();
    console.warn("WebGL context lost. Attempting restore...");
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <Suspense fallback={<LoadingScreen />}>
        <Canvas
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: false,
            failIfMajorPerformanceCaveat: false,
          }}
          dpr={pixelRatioFromStore || pixelRatio}
          camera={{ fov: 60, near: 0.001, far: 2000000 }}
          shadows={false}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", handleContextLost);
          }}
        >
          <CanvasInner />
        </Canvas>
      </Suspense>
      <HUD />
    </div>
  );
}
