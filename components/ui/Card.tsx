"use client";
import { useThemeStore } from "@/store/store";
import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = "" }: CardProps) => {
  const { isDark } = useThemeStore();

  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl p-6
        backdrop-blur-xl border
        transition-all duration-500
        ${
          isDark
            ? "bg-white/5 border-white/10 shadow-2xl shadow-black/30"
            : "bg-white/80 border-gray-200/70 shadow-xl shadow-black/5"
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
};
