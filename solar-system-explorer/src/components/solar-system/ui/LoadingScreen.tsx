import { useProgress } from "@react-three/drei";

export function LoadingScreen() {
  const { progress } = useProgress();

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
      <div className="mb-8 text-center">
        <div className="text-4xl font-bold tracking-widest text-white mb-2">SOLAR SYSTEM</div>
        <div className="text-sm tracking-[0.3em] text-gray-400 uppercase">Explorer</div>
      </div>
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-3 text-xs text-gray-500 tracking-widest">
        {Math.round(progress)}%
      </div>
    </div>
  );
}
