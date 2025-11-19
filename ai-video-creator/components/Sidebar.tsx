"use client";

interface SidebarProps {
  activeTab: "editor" | "templates" | "export";
  setActiveTab: (tab: "editor" | "templates" | "export") => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const tabs = [
    { id: "editor" as const, label: "Editor", icon: "✏️" },
    { id: "templates" as const, label: "Templates", icon: "📋" },
    { id: "export" as const, label: "Export", icon: "📤" },
  ];

  return (
    <aside className="w-64 bg-black/20 backdrop-blur-lg border-r border-white/10 p-4">
      <nav className="space-y-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/50 text-white"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="font-medium">{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-8 p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-500/20">
        <h3 className="text-white font-semibold mb-2">AI Features</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• Text to Video</li>
          <li>• Auto Transitions</li>
          <li>• Smart Layouts</li>
          <li>• AI Effects</li>
        </ul>
      </div>
    </aside>
  );
}
