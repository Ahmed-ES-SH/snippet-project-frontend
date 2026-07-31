import { FaGithub, FaStar, FaTerminal } from "react-icons/fa";

const tools = [
  { name: "Snippet Manager CLI", icon: FaTerminal, percentage: 100, users: "8k+" },
  { name: "GitHub CLI", icon: FaGithub, percentage: 75, users: "6k+" },
  { name: "Warp", icon: FaTerminal, percentage: 37.5, users: "3k+" },
  { name: "Fig", icon: FaTerminal, percentage: 25, users: "2k+" },
];

export default function CliTrusted() {
  return (
    <section className="py-20 px-4" aria-labelledby="trusted-heading">
      <div className="max-w-6xl mx-auto">
        <div className="bg-surface-low border border-outline-variant rounded-xl p-xl">
          <div className="grid md:grid-cols-2 gap-xl items-center">
            {/* Left Side */}
            <div>
              <h2
                id="trusted-heading"
                className="text-headline-lg font-semibold text-on-surface mb-4"
              >
                Trusted by{" "}
                <span className="text-solar-orange">developers</span> worldwide
              </h2>
              <p className="text-body-md text-on-surface-variant mb-8 leading-relaxed">
                Join thousands of developers who use Snippet Manager to supercharge their daily workflow.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="flex items-center gap-2 bg-surface-container-high border border-outline-variant px-5 py-2.5 rounded-lg text-on-surface hover:bg-surface-container-highest transition-colors focus-visible:outline-2 focus-visible:outline-solar-orange focus-visible:outline-offset-2"
                >
                  <FaGithub className="w-5 h-5" />
                  <span>View on GitHub</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-surface-container-high border border-outline-variant px-5 py-2.5 rounded-lg text-on-surface hover:bg-surface-container-highest transition-colors focus-visible:outline-2 focus-visible:outline-solar-orange focus-visible:outline-offset-2"
                >
                  <FaStar className="w-5 h-5 text-solar-orange" />
                  <span>8k+</span>
                </a>
              </div>
            </div>

            {/* Right Side - Comparison Bars */}
            <div>
              <div className="text-right mb-4">
                <span className="text-label-md text-on-surface-variant uppercase tracking-wider">
                  Developers
                </span>
              </div>
              <div className="space-y-4" role="list" aria-label="CLI tool adoption comparison">
                {tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <div key={tool.name} className="flex items-center gap-4" role="listitem">
                      <div className="flex items-center gap-3 w-48 shrink-0">
                        <Icon className="w-5 h-5 text-on-surface-variant" aria-hidden="true" />
                        <span className="text-on-surface text-sm truncate" title={tool.name}>
                          {tool.name}
                        </span>
                      </div>
                      <div
                        className="flex-1 h-3 bg-surface-container-high rounded-full overflow-hidden"
                        role="progressbar"
                        aria-valuenow={tool.percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${tool.name}: ${tool.users} developers`}
                      >
                        <div
                          className={`h-full rounded-full ${
                            tool.name === "Snippet Manager CLI"
                              ? "bg-solar-orange"
                              : "bg-outline-variant"
                          }`}
                          style={{ width: `${tool.percentage}%` }}
                        />
                      </div>
                      <span className="text-on-surface-variant text-sm w-12 text-right tabular-nums">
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
