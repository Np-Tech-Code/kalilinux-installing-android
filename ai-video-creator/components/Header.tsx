"use client";

interface HeaderProps {
  onExport?: () => void;
}

export default function Header({ onExport }: HeaderProps) {
  return (
    <header className="h-16 bg-black/30 backdrop-blur-lg border-b border-white/10 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">AI Video Creator</h1>
          <p className="text-xs text-gray-400">Create stunning videos with AI</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={onExport}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Export Video
        </button>
      </div>
    </header>
  );
}
