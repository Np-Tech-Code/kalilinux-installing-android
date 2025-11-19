"use client";

import { useState } from "react";
import { Scene } from "@/types/video";
import { exportVideo, downloadVideo } from "@/utils/videoExport";

interface ExportModalProps {
  scenes: Scene[];
  onClose: () => void;
}

export default function ExportModal({ scenes, onClose }: ExportModalProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exportComplete, setExportComplete] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    setProgress(0);

    try {
      const blob = await exportVideo(scenes, (p) => setProgress(p));
      downloadVideo(blob);
      setExportComplete(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Export failed. Please try again.");
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-900 rounded-2xl border border-white/10 p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-white mb-4">Export Video</h2>

        {!isExporting && !exportComplete && (
          <>
            <div className="space-y-4 mb-6">
              <div className="bg-white/5 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Total Scenes:</span>
                  <span className="text-white font-medium">{scenes.length}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Duration:</span>
                  <span className="text-white font-medium">
                    {scenes.reduce((acc, s) => acc + s.duration, 0)}s
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Format:</span>
                  <span className="text-white font-medium">WebM (VP9)</span>
                </div>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <p className="text-sm text-purple-200">
                  💡 Your video will be exported in high quality WebM format. The export process
                  may take a few moments depending on the number of scenes.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-3 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleExport}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Export Now
              </button>
            </div>
          </>
        )}

        {isExporting && !exportComplete && (
          <div className="space-y-4">
            <div className="flex items-center justify-center py-8">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-purple-500/20 rounded-full"></div>
                <div className="absolute top-0 left-0 w-20 h-20 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Exporting...</span>
                <span className="text-white font-medium">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <p className="text-center text-sm text-gray-400">
              Please wait while we render your video...
            </p>
          </div>
        )}

        {exportComplete && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Export Complete!</h3>
            <p className="text-gray-400">Your video has been downloaded.</p>
          </div>
        )}
      </div>
    </div>
  );
}
