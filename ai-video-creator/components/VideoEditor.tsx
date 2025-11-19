"use client";

import { useState, useRef, useEffect } from "react";
import Canvas from "@/components/Canvas";
import Timeline from "@/components/Timeline";
import ControlPanel from "@/components/ControlPanel";
import { Scene } from "@/types/video";

interface VideoEditorProps {
  scenes: Scene[];
  setScenes: (scenes: Scene[]) => void;
}

export default function VideoEditor({ scenes, setScenes }: VideoEditorProps) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const currentScene = scenes[currentSceneIndex];

  const addScene = (type: "text" | "image" | "video") => {
    const newScene: Scene = {
      id: Date.now().toString(),
      type,
      duration: 3,
      content: type === "text" ? "New Scene" : "",
      background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      textColor: "#ffffff",
      fontSize: 48,
      animation: "fadeIn",
    };
    setScenes([...scenes, newScene]);
    setCurrentSceneIndex(scenes.length);
  };

  const updateScene = (id: string, updates: Partial<Scene>) => {
    setScenes(scenes.map((scene) => (scene.id === id ? { ...scene, ...updates } : scene)));
  };

  const deleteScene = (id: string) => {
    if (scenes.length > 1) {
      const newScenes = scenes.filter((scene) => scene.id !== id);
      setScenes(newScenes);
      if (currentSceneIndex >= newScenes.length) {
        setCurrentSceneIndex(newScenes.length - 1);
      }
    }
  };

  const totalDuration = scenes.reduce((acc, scene) => acc + scene.duration, 0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.1;
          if (next >= totalDuration) {
            setIsPlaying(false);
            return 0;
          }
          return next;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalDuration]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 flex gap-4 p-4">
        <div className="flex-1 flex flex-col gap-4">
          <Canvas scene={currentScene} isPlaying={isPlaying} currentTime={currentTime} />
          <Timeline
            scenes={scenes}
            currentSceneIndex={currentSceneIndex}
            setCurrentSceneIndex={setCurrentSceneIndex}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            currentTime={currentTime}
            setCurrentTime={setCurrentTime}
            totalDuration={totalDuration}
          />
        </div>
        <ControlPanel
          currentScene={currentScene}
          updateScene={updateScene}
          addScene={addScene}
          deleteScene={deleteScene}
          scenes={scenes}
        />
      </div>
    </div>
  );
}
