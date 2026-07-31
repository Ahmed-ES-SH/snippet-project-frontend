"use client";

import { useState } from "react";
import { FaCopy, FaCheck } from "react-icons/fa";
import CLIHeroBackground from "./CLIBackground";
import Link from "next/link";

export default function CliHero() {
  const [copied, setCopied] = useState(false);
  const installCommand = "npm install -g snippet-manager/cli";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <CLIHeroBackground />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-on-surface mb-6 leading-tight">
          Your snippets.
          <br />
          <span className="text-solar-orange">Anywhere.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-on-surface-variant text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          The Snippet Manager CLI brings your entire library to your terminal.
          Search, create, edit, and manage snippets without leaving your
          workflow.
        </p>

        {/* //////////////////////////////////////////// Platform Tabs */}
        {/* <PlatformTabs /> */}

        {/* Install Command */}
        <div className="flex items-center gap-3 bg-surface-container-low border border-outline-variant rounded-lg px-5 py-3 mb-6 font-mono">
          <span className="text-solar-orange">$</span>
          <code className="text-on-surface text-sm md:text-base">
            {installCommand}
          </code>
          <button
            onClick={handleCopy}
            className="ml-2 text-on-surface-variant hover:text-solar-orange transition-colors"
            aria-label="Copy install command"
          >
            {copied ? (
              <FaCheck className="w-4 h-4 text-success" />
            ) : (
              <FaCopy className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* View Installation Guide */}
        <Link
          href="#"
          className="text-on-surface-variant hover:text-solar-orange transition-colors flex items-center gap-2 text-sm"
        >
          View installation guide
          <span className="text-lg">→</span>
        </Link>
      </div>
    </section>
  );
}
