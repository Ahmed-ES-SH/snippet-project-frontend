import {
  FaTerminal,
  FaDesktop,
  FaGlobe,
  FaCloud,
  FaComments,
} from "react-icons/fa";

export default function PlatformTabs() {
  const platforms = [
    { id: "cli", label: "CLI", icon: FaTerminal, active: true },
    { id: "desktop", label: "Desktop", icon: FaDesktop, active: false },
    { id: "web", label: "Web", icon: FaGlobe, active: false },
    { id: "cloud", label: "Cloud", icon: FaCloud, active: false, soon: true },
    { id: "chat", label: "Chat", icon: FaComments, active: false, soon: true },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
      {platforms.map((platform) => {
        const Icon = platform.icon;
        return (
          <button
            key={platform.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              platform.active
                ? "bg-surface-container-high text-on-surface border border-outline-variant"
                : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{platform.label}</span>
            {platform.soon && (
              <span className="text-xs bg-solar-orange/20 text-solar-orange px-2 py-0.5 rounded-full">
                Soon
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
