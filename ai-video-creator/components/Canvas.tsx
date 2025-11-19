"use client";

import { useEffect, useRef } from "react";
import { Scene } from "@/types/video";
import { motion } from "framer-motion";

interface CanvasProps {
  scene: Scene;
  isPlaying: boolean;
  currentTime: number;
}

export default function Canvas({ scene, isPlaying, currentTime }: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 1920;
    canvas.height = 1080;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (scene.background.startsWith("linear-gradient")) {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      const colors = scene.background.match(/#[0-9a-fA-F]{6}/g) || ["#667eea", "#764ba2"];
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(1, colors[1] || colors[0]);
      ctx.fillStyle = gradient;
    } else {
      ctx.fillStyle = scene.background;
    }
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (scene.type === "text" && scene.content) {
      ctx.fillStyle = scene.textColor || "#ffffff";
      ctx.font = `bold ${scene.fontSize || 48}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const lines = scene.content.split("\n");
      const lineHeight = (scene.fontSize || 48) * 1.2;
      const startY = canvas.height / 2 - ((lines.length - 1) * lineHeight) / 2;

      lines.forEach((line, index) => {
        ctx.fillText(line, canvas.width / 2, startY + index * lineHeight);
      });
    }
  }, [scene]);

  const getAnimation = () => {
    switch (scene.animation) {
      case "fadeIn":
        return { opacity: [0, 1], scale: [0.9, 1] };
      case "slideIn":
        return { x: [-100, 0], opacity: [0, 1] };
      case "zoomIn":
        return { scale: [0.5, 1], opacity: [0, 1] };
      default:
        return {};
    }
  };

  return (
    <div className="bg-black/30 backdrop-blur-lg rounded-xl border border-white/10 p-4 flex-1 flex items-center justify-center">
      <motion.div
        key={scene.id}
        initial={getAnimation()}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl"
      >
        <canvas ref={canvasRef} className="w-full h-full" />
        {isPlaying && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            LIVE
          </div>
        )}
      </motion.div>
    </div>
  );
}
