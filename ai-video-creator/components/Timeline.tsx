"use client";

import { Scene } from "@/types/video";

interface TimelineProps {
  scenes: Scene[];
  currentSceneIndex: number;
  setCurrentSceneIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  currentTime: number;
  setCurrentTime: (time: number) => void;
  totalDuration: number;
}

export default function Timeline({
  scenes,
  currentSceneIndex,
  setCurrentSceneIndex,
  isPlaying,
  setIsPlaying,
  currentTime,
  setCurrentTime,
  totalDuration,
}: TimelineProps) {
  return (
    <div className="bg-black/30 backdrop-blur-lg rounded-xl border border-white/10 p-4">
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity"
        >
          {isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-white text-sm font-medium">
              {currentTime.toFixed(1)}s / {totalDuration.toFixed(1)}s
            </span>
          </div>
          <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="absolute h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
              style={{ width: `${(currentTime / totalDuration) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-white font-semibold text-sm mb-2">Scenes</h3>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {scenes.map((scene, index) => (
            <button
              key={scene.id}
              onClick={() => setCurrentSceneIndex(index)}
              className={`flex-shrink-0 w-32 h-20 rounded-lg border-2 transition-all ${
                currentSceneIndex === index
                  ? "border-purple-500 ring-2 ring-purple-500/50"
                  : "border-white/20 hover:border-white/40"
              }`}
              style={{ background: scene.background }}
            >
              <div className="w-full h-full flex items-center justify-center text-white text-xs font-medium p-2 bg-black/30">
                {scene.type === "text" ? scene.content?.substring(0, 20) : `Scene ${index + 1}`}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
