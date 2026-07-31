"use client";

import { AuthSlice } from "@/app/store/AuthSlice";
import { useTranslation } from "@/app/hooks/global/useTranslation";
import { FaSearch } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import UserDropdown from "./UserDropdown";

export default function Navbar() {
  const { user, isAuthenticated } = AuthSlice();
  const t = useTranslation("Home");

  return (
    <nav
      className="fixed top-0 w-full bg-surface-container-low border-b border-outline-variant z-50 flex justify-between items-center px-margin-desktop h-16"
      aria-label="Main navigation"
    >
      <Link href="/" className="flex items-center gap-lg">
        <Image
          src="/logo.png"
          alt="SnippetVault"
          width={360}
          height={360}
          className="w-32"
          priority
        />
      </Link>
      <div className="flex items-center gap-md">
        {isAuthenticated && (
           <div className="hidden lg:flex items-center bg-surface-lowest rounded-sm px-md py-sm border border-outline-variant focus-within:border-solar-orange transition-colors">
            <FaSearch className="text-icon-input w-5 h-5 shrink-0" />
            <input
              className="bg-transparent border-none focus:ring-0 text-sm text-on-surface placeholder:text-outline w-48 font-body-sm ml-sm"
              placeholder={t.nav.searchPlaceholder}
              type="search"
              aria-label={t.nav.searchPlaceholder}
            />
          </div>
        )}

        <div className="flex items-center gap-sm ms-md">
          {isAuthenticated && user ? (
            <UserDropdown user={user} />
          ) : (
            <>
              <Link
                href={"/login"}
                className="text-on-surface-variant font-body-md px-md py-sm rounded-sm hover:text-on-surface transition-colors"
              >
                {t.nav.signIn}
              </Link>
              <Link
                href={"/signup"}
                className="bg-primary-container text-on-primary-container px-lg py-sm font-bold rounded-sm hover:brightness-110 active:scale-[0.98] transition-all"
              >
                {t.nav.register}
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
