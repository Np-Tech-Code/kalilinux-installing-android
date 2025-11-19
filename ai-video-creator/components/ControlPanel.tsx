"use client";

import { useState } from "react";
import { Scene } from "@/types/video";

interface ControlPanelProps {
  currentScene: Scene;
  updateScene: (id: string, updates: Partial<Scene>) => void;
  addScene: (type: "text" | "image" | "video") => void;
  deleteScene: (id: string) => void;
  scenes: Scene[];
}

export default function ControlPanel({
  currentScene,
  updateScene,
  addScene,
  deleteScene,
  scenes,
}: ControlPanelProps) {
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAIGenerate = () => {
    if (!aiPrompt.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      const aiGeneratedContent = `AI Generated: ${aiPrompt}`;
      updateScene(currentScene.id, { content: aiGeneratedContent });
      setIsGenerating(false);
      setAiPrompt("");
    }, 1500);
  };

  const gradients = [
    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
  ];

  return (
    <div className="w-80 bg-black/30 backdrop-blur-lg rounded-xl border border-white/10 p-4 overflow-y-auto">
      <h2 className="text-white font-bold text-lg mb-4">Scene Controls</h2>

      <div className="space-y-4">
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg p-4 border border-purple-500/20">
          <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
            <span>🤖</span> AI Text Generator
          </h3>
          <textarea
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="Describe your scene... (e.g., 'Create a welcome message for a tech startup')"
            className="w-full bg-white/10 text-white rounded-lg p-2 text-sm border border-white/20 focus:border-purple-500 focus:outline-none resize-none"
            rows={3}
          />
          <button
            onClick={handleAIGenerate}
            disabled={isGenerating || !aiPrompt.trim()}
            className="w-full mt-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? "Generating..." : "Generate with AI"}
          </button>
        </div>

        <div>
          <label className="text-white text-sm font-medium mb-2 block">Scene Content</label>
          <textarea
            value={currentScene.content || ""}
            onChange={(e) => updateScene(currentScene.id, { content: e.target.value })}
            className="w-full bg-white/10 text-white rounded-lg p-2 text-sm border border-white/20 focus:border-purple-500 focus:outline-none resize-none"
            rows={3}
          />
        </div>

        <div>
          <label className="text-white text-sm font-medium mb-2 block">Duration (seconds)</label>
          <input
            type="number"
            value={currentScene.duration}
            onChange={(e) => updateScene(currentScene.id, { duration: Number(e.target.value) })}
            min="1"
            max="30"
            className="w-full bg-white/10 text-white rounded-lg p-2 text-sm border border-white/20 focus:border-purple-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="text-white text-sm font-medium mb-2 block">Font Size</label>
          <input
            type="range"
            value={currentScene.fontSize || 48}
            onChange={(e) => updateScene(currentScene.id, { fontSize: Number(e.target.value) })}
            min="24"
            max="96"
            className="w-full"
          />
          <span className="text-white text-xs">{currentScene.fontSize || 48}px</span>
        </div>

        <div>
          <label className="text-white text-sm font-medium mb-2 block">Text Color</label>
          <input
            type="color"
            value={currentScene.textColor || "#ffffff"}
            onChange={(e) => updateScene(currentScene.id, { textColor: e.target.value })}
            className="w-full h-10 bg-white/10 rounded-lg border border-white/20 cursor-pointer"
          />
        </div>

        <div>
          <label className="text-white text-sm font-medium mb-2 block">Background</label>
          <div className="grid grid-cols-3 gap-2">
            {gradients.map((gradient, index) => (
              <button
                key={index}
                onClick={() => updateScene(currentScene.id, { background: gradient })}
                className={`h-12 rounded-lg border-2 transition-all ${
                  currentScene.background === gradient
                    ? "border-white ring-2 ring-white/50"
                    : "border-white/20 hover:border-white/40"
                }`}
                style={{ background: gradient }}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="text-white text-sm font-medium mb-2 block">Animation</label>
          <select
            value={currentScene.animation || "fadeIn"}
            onChange={(e) =>
              updateScene(currentScene.id, {
                animation: e.target.value as "fadeIn" | "slideIn" | "zoomIn",
              })
            }
            className="w-full bg-white/10 text-white rounded-lg p-2 text-sm border border-white/20 focus:border-purple-500 focus:outline-none"
          >
            <option value="fadeIn">Fade In</option>
            <option value="slideIn">Slide In</option>
            <option value="zoomIn">Zoom In</option>
          </select>
        </div>

        <div className="pt-4 border-t border-white/10">
          <label className="text-white text-sm font-medium mb-2 block">Add New Scene</label>
          <div className="flex gap-2">
            <button
              onClick={() => addScene("text")}
              className="flex-1 px-3 py-2 bg-white/10 text-white rounded-lg text-sm hover:bg-white/20 transition-colors border border-white/20"
            >
              + Text
            </button>
          </div>
        </div>

        {scenes.length > 1 && (
          <button
            onClick={() => deleteScene(currentScene.id)}
            className="w-full px-4 py-2 bg-red-500/20 text-red-300 rounded-lg font-medium hover:bg-red-500/30 transition-colors border border-red-500/30"
          >
            Delete Scene
          </button>
        )}
      </div>
    </div>
  );
}
