"use client";

import { useThemeStore } from "@/store/store";

export function ThemeToggle() {
  const { isDark, toggleTheme } = useThemeStore();

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative p-2.5 rounded-full transition-all duration-500
        ${
          isDark
            ? "bg-white/10 hover:bg-white/20 shadow-lg shadow-white/10"
            : "bg-gray-100 hover:bg-gray-200 shadow-lg shadow-black/10"
        }
        active:scale-90 focus:outline-none focus:ring-4 focus:ring-blue-500/30
      `}
      aria-label="Toggle theme"
    >
      <div className="relative w-6 h-6">
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDark ? "opacity-100" : "opacity-0"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-6 h-6 text-yellow-500"
          >
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </svg>
        </div>

        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDark ? "opacity-0" : "opacity-100"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-6 h-6 text-blue-400"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </div>
      </div>
    </button>
  );
}
