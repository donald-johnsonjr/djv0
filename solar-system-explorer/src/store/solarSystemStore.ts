import { create } from "zustand";

export type CameraMode = "FREE" | "PLANET_LOCK" | "TRANSITION";
export type ScaleMode = "compressed" | "realistic";
export type QualityTier = "high" | "medium" | "low";

interface SolarSystemState {
  cameraMode: CameraMode;
  lockedPlanetId: string | null;
  transitionTarget: string | null;
  selectedPlanetId: string | null;
  showInfoCard: boolean;
  showOrbits: boolean;
  scaleMode: ScaleMode;
  showHelp: boolean;
  qualityTier: QualityTier;
  pixelRatio: number;
  timeScale: number;
  simulationTime: number;

  selectPlanet: (id: string | null) => void;
  lockCameraTo: (id: string) => void;
  freeCameraMode: () => void;
  finishTransition: () => void;
  toggleOrbits: () => void;
  toggleScaleMode: () => void;
  dismissHelp: () => void;
  setQualityTier: (tier: QualityTier) => void;
  setPixelRatio: (dpr: number) => void;
  tickSimulation: (deltaMs: number) => void;
  setTimeScale: (scale: number) => void;
}

export const useSolarSystemStore = create<SolarSystemState>((set) => ({
  cameraMode: "FREE",
  lockedPlanetId: null,
  transitionTarget: null,
  selectedPlanetId: null,
  showInfoCard: false,
  showOrbits: true,
  scaleMode: "compressed",
  showHelp: true,
  qualityTier: "high",
  pixelRatio: Math.min(window.devicePixelRatio, 2),
  timeScale: 1000,
  simulationTime: 0,

  selectPlanet: (id) =>
    set({ selectedPlanetId: id, showInfoCard: id !== null }),

  lockCameraTo: (id) =>
    set({ cameraMode: "TRANSITION", transitionTarget: id }),

  freeCameraMode: () =>
    set({ cameraMode: "FREE", lockedPlanetId: null, transitionTarget: null }),

  finishTransition: () =>
    set((state) => ({
      cameraMode: "PLANET_LOCK",
      lockedPlanetId: state.transitionTarget,
      transitionTarget: null,
    })),

  toggleOrbits: () => set((state) => ({ showOrbits: !state.showOrbits })),

  toggleScaleMode: () =>
    set((state) => ({
      scaleMode: state.scaleMode === "compressed" ? "realistic" : "compressed",
    })),

  dismissHelp: () => set({ showHelp: false }),

  setQualityTier: (tier) => set({ qualityTier: tier }),

  setPixelRatio: (dpr) => set({ pixelRatio: dpr }),

  tickSimulation: (deltaMs) =>
    set((state) => ({
      simulationTime: state.simulationTime + deltaMs * state.timeScale,
    })),

  setTimeScale: (scale) => set({ timeScale: scale }),
}));

export const SCALE_CONFIG = {
  compressed: { auToUnits: 50, radiusMultiplier: 200 },
  realistic: { auToUnits: 500, radiusMultiplier: 1 },
};
