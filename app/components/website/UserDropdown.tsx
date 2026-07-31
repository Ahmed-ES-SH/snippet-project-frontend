"use client";

import { useRef, useState } from "react";
import { AuthSlice } from "@/app/store/AuthSlice";
import { useClickOutside } from "@/app/hooks/global/useClickOutside";
import { User } from "@/app/types/user";
import Link from "next/link";
import {
  FaUser,
  FaCode,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const MENU_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: FaUser },
  { label: "My Snippets", href: "/my-snippets", icon: FaCode },
  { label: "Settings", href: "/settings", icon: FaCog },
] as const;

interface UserDropdownProps {
  user: User;
}

export default function UserDropdown({ user }: UserDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const logout = AuthSlice((s) => s.logout);

  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-sm bg-surface-lowest px-md py-sm rounded-sm border border-outline-variant hover:border-solar-orange transition-colors cursor-pointer"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <div className="w-8 h-8 rounded-full bg-solar-orange text-on-primary-container flex items-center justify-center text-sm font-bold">
          {user.firstName?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
        </div>
        <span className="text-on-surface font-body-md">{user.firstName}</span>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-sm w-56 bg-surface-container-low border border-outline-variant rounded-sm shadow-lg py-xs z-50"
          role="menu"
        >
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-md px-md py-sm text-on-surface font-body-md hover:bg-surface-container-high transition-colors"
              role="menuitem"
            >
              <item.icon className="w-4 h-4 text-outline" />
              {item.label}
            </Link>
          ))}
          <hr className="border-outline-variant my-xs" />
          <button
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="flex items-center gap-md w-full px-md py-sm text-on-surface font-body-md hover:bg-surface-container-high transition-colors cursor-pointer"
            role="menuitem"
          >
            <FaSignOutAlt className="w-4 h-4 text-outline" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
