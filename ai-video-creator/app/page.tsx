"use client";

import { useState, useRef } from "react";
import VideoEditor from "@/components/VideoEditor";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ExportModal from "@/components/ExportModal";
import { Scene } from "@/types/video";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"editor" | "templates" | "export">("editor");
  const [showExportModal, setShowExportModal] = useState(false);
  const [scenes, setScenes] = useState<Scene[]>([
    {
      id: "1",
      type: "text",
      duration: 3,
      content: "Welcome to AI Video Creator",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      textColor: "#ffffff",
      fontSize: 48,
      animation: "fadeIn",
    },
  ]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header onExport={() => setShowExportModal(true)} />
      <div className="flex h-[calc(100vh-64px)]">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1 overflow-hidden">
          {activeTab === "editor" && <VideoEditor scenes={scenes} setScenes={setScenes} />}
          {activeTab === "templates" && (
            <div className="flex items-center justify-center h-full text-white">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">AI Templates Coming Soon</h2>
                <p className="text-gray-300">Explore pre-made AI video templates</p>
              </div>
            </div>
          )}
          {activeTab === "export" && (
            <div className="flex items-center justify-center h-full text-white">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Export Your Video</h2>
                <p className="text-gray-300">Export options will appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>
      {showExportModal && (
        <ExportModal scenes={scenes} onClose={() => setShowExportModal(false)} />
      )}
    </main>
  );
}
