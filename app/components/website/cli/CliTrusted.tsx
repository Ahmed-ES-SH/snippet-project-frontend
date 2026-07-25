"use client";

import { FaGithub, FaStar } from "react-icons/fa";
import { FaTerminal } from "react-icons/fa";

const tools = [
  { name: "Snippet Manager CLI", icon: FaTerminal, percentage: 100, users: "8k+" },
  { name: "GitHub CLI", icon: FaGithub, percentage: 75, users: "6k+" },
  { name: "Warp", icon: FaTerminal, percentage: 37.5, users: "3k+" },
  { name: "Fig", icon: FaTerminal, percentage: 25, users: "2k+" },
];

export default function CliTrusted() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-4">
                Trusted by{" "}
                <span className="text-solar-orange">developers</span> worldwide
              </h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">
                Join thousands of developers who use Snippet Manager to supercharge their daily workflow.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="flex items-center gap-2 bg-surface-container-high border border-outline-variant px-5 py-2.5 rounded-lg text-on-surface hover:bg-surface-container-highest transition-colors"
                >
                  <FaGithub className="w-5 h-5" />
                  <span>View on GitHub</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-surface-container-high border border-outline-variant px-5 py-2.5 rounded-lg text-on-surface hover:bg-surface-container-highest transition-colors"
                >
                  <FaStar className="w-5 h-5 text-solar-orange" />
                  <span>8k+</span>
                </a>
              </div>
            </div>

            {/* Right Side - Comparison Bars */}
            <div>
              <div className="text-right mb-4">
                <span className="text-on-surface-variant text-sm">Developers</span>
              </div>
              <div className="space-y-4">
                {tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <div key={tool.name} className="flex items-center gap-4">
                      <div className="flex items-center gap-3 w-48 shrink-0">
                        <Icon className="w-5 h-5 text-on-surface-variant" />
                        <span className="text-on-surface text-sm truncate">
                          {tool.name}
                        </span>
                      </div>
                      <div className="flex-1 h-3 bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            tool.name === "Snippet Manager CLI"
                              ? "bg-solar-orange"
                              : "bg-outline-variant"
                          }`}
                          style={{ width: `${tool.percentage}%` }}
                        />
                      </div>
                      <span className="text-on-surface-variant text-sm w-12 text-right">
                        {tool.users}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
