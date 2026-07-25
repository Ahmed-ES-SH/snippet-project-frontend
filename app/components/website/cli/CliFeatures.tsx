"use client";

import { FaSearch, FaPlus, FaSync, FaTag, FaShareAlt, FaStar } from "react-icons/fa";

const features = [
  {
    icon: FaSearch,
    title: "Search Anywhere",
    description: "Find snippets instantly with fuzzy search.",
  },
  {
    icon: FaPlus,
    title: "Create & Edit",
    description: "Create new snippets or edit existing ones on the go.",
  },
  {
    icon: FaSync,
    title: "Sync Everywhere",
    description: "All changes are synced with your account.",
  },
  {
    icon: FaTag,
    title: "Tag & Organize",
    description: "Manage tags and keep your snippets organized.",
  },
  {
    icon: FaShareAlt,
    title: "Share Easily",
    description: "Generate share links and publish snippets.",
  },
  {
    icon: FaStar,
    title: "Favorites",
    description: "Add or remove snippets from your favorites.",
  },
];

export default function CliFeatures() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center p-4"
              >
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-solar-orange" />
                </div>
                <h3 className="text-on-surface font-semibold text-sm mb-2">
                  {feature.title}
                </h3>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
