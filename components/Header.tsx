"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { useThemeStore } from "@/store/store";

export function Header() {
  const { isDark } = useThemeStore();
  const SITE_NAME = "Project App";

  return (
    <header
      className={`
        sticky top-0 z-50 w-full border-b
        backdrop-blur-2xl transition-all duration-500
        ${
          isDark
            ? "bg-black/70 border-white/10 shadow-2xl shadow-black/50"
            : "bg-white/80 border-gray-200/60 shadow-2xl shadow-black/10"
        }
      `}
    >
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group flex items-center space-x-3 transition-all duration-300 hover:scale-105"
        >
          <div
            className={`
              w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg
              shadow-lg transition-all duration-300
              ${
                isDark
                  ? "bg-gradient-to-br from-blue-500 to-purple-600 shadow-blue-500/50"
                  : "bg-gradient-to-br from-blue-600 to-indigo-700 shadow-blue-600/40"
              }
            `}
          >
            P
          </div>
          <span
            className={`
              text-xl font-bold tracking-tight transition-colors
              ${isDark ? "text-white" : "text-gray-900"}
            `}
          >
            {SITE_NAME}
          </span>
        </Link>

        <nav className="flex items-center space-x-8">
          <Link
            href="/dashboard"
            className={`
              hidden sm:block text-sm font-semibold transition-all duration-300
              ${
                isDark
                  ? "text-gray-300 hover:text-white hover:bg-white/10 px-4 py-2 rounded-full"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-full"
              }
            `}
          >
            Dashboard
          </Link>

          <Link
            href="/contact"
            className={`
              hidden sm:block text-sm font-semibold transition-all duration-300
              ${
                isDark
                  ? "text-gray-300 hover:text-white hover:bg-white/10 px-4 py-2 rounded-full"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-full"
              }
            `}
          >
            Contact
          </Link>

          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
