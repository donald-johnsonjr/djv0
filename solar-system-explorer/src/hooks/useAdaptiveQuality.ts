import { useEffect } from "react";
import { useSolarSystemStore, type QualityTier } from "@/store/solarSystemStore";

export function useAdaptiveQuality() {
  const setQualityTier = useSolarSystemStore((s) => s.setQualityTier);
  const setPixelRatio = useSolarSystemStore((s) => s.setPixelRatio);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      (canvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) {
      setQualityTier("low");
      setPixelRatio(1);
      return;
    }

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL).toLowerCase()
      : "";

    let tier: QualityTier = "medium";
    let dpr = Math.min(window.devicePixelRatio, 2);

    // High-end Samsung GPUs: Adreno 6xx/7xx (Galaxy S20-S25), Mali-G78/G710
    if (
      /adreno.*(6[5-9][0-9]|7[0-9][0-9])/.test(renderer) ||
      /mali-g(78|710|715)/.test(renderer)
    ) {
      tier = "high";
      dpr = Math.min(window.devicePixelRatio, 2);
    }
    // Mid-range: Adreno 5xx, Mali-G57/G68
    else if (
      /adreno.*(5[0-9][0-9])/.test(renderer) ||
      /mali-g(57|68)/.test(renderer)
    ) {
      tier = "medium";
      dpr = Math.min(window.devicePixelRatio, 1.5);
    }
    // Low-end or unknown
    else {
      tier = "low";
      dpr = 1;
    }

    setQualityTier(tier);
    setPixelRatio(dpr);
  }, [setQualityTier, setPixelRatio]);

  return {
    qualityTier: useSolarSystemStore((s) => s.qualityTier),
    pixelRatio: useSolarSystemStore((s) => s.pixelRatio),
  };
}
