"use client";

import { useState } from "react";
import {
  VscFiles,
  VscSearch,
  VscSourceControl,
  VscExtensions,
  VscAccount,
} from "react-icons/vsc";

type ActiveTab = "files" | "search" | "git" | "extensions" | "account";

export default function ActivityBar() {
  const [active, setActive] = useState<ActiveTab>("files");

  const iconClass = (tab: ActiveTab) =>
    `
      relative
      cursor-pointer
      transition-all
      duration-200
      ${
        active === tab
          ? "text-solar-orange"
          : "text-outline hover:text-on-surface"
      }
    `;

  return (
    <div
      className="
      w-14
      bg-surface-container-low
      border-r
      border-outline-variant
      flex
      flex-col
      items-center
      py-5
      gap-6
      "
    >
      <button onClick={() => setActive("files")} className={iconClass("files")}>
        {active === "files" && (
          <span className="absolute -left-5.5 top-1/2 -translate-y-1/2 h-7 w-1 rounded-r-full bg-solar-orange" />
        )}
        <VscFiles size={22} />
      </button>

      <button
        onClick={() => setActive("search")}
        className={iconClass("search")}
      >
        {active === "search" && (
          <span className="absolute -left-5.5 top-1/2 -translate-y-1/2 h-7 w-1 rounded-r-full bg-solar-orange" />
        )}
        <VscSearch size={20} />
      </button>

      <button onClick={() => setActive("git")} className={iconClass("git")}>
        {active === "git" && (
          <span className="absolute -left-5.5 top-1/2 -translate-y-1/2 h-7 w-1 rounded-r-full bg-solar-orange" />
        )}
        <VscSourceControl size={20} />
      </button>

      <button
        onClick={() => setActive("extensions")}
        className={iconClass("extensions")}
      >
        {active === "extensions" && (
          <span className="absolute -left-5.5 top-1/2 -translate-y-1/2 h-7 w-1 rounded-r-full bg-solar-orange" />
        )}
        <VscExtensions size={20} />
      </button>

      <div className="mt-auto">
        <button
          onClick={() => setActive("account")}
          className={iconClass("account")}
        >
          {active === "account" && (
            <span className="absolute -left-5.5 top-1/2 -translate-y-1/2 h-7 w-1 rounded-r-full bg-solar-orange" />
          )}
          <VscAccount size={20} />
        </button>
      </div>
    </div>
  );
}
