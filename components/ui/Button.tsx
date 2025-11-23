"use client";

import { useThemeStore } from "@/store/store";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  variant?: "primary" | "secondary" | "ghost" | "outline" | "success";
}

export const Button = ({
  className = "",
  variant = "primary",
  disabled,
  ...props
}: ButtonProps) => {
  const { isDark } = useThemeStore();

  const baseStyles = `
    relative overflow-hidden
    px-6 py-3 rounded-full font-semibold text-sm tracking-tight
    transition-all duration-300 transform active:scale-95
    focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-transparent
    disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
    flex items-center justify-center gap-2
  `;

  const variants = {
    primary: `
      ${
        isDark
          ? "bg-white text-black hover:bg-gray-200 focus:ring-white/30 shadow-lg shadow-white/10"
          : "bg-black text-white hover:bg-gray-800 focus:ring-black/30 shadow-lg shadow-black/20"
      }
      font-bold
    `,

    secondary: `
      ${
        isDark
          ? "bg-white/10 text-white hover:bg-white/20 border border-white/20 focus:ring-white/30"
          : "bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300 focus:ring-gray-400"
      }
      backdrop-blur-md
    `,

    outline: `
      ${
        isDark
          ? "bg-transparent text-white border-2 border-white/40 hover:bg-white/10 hover:border-white/60 focus:ring-white/30"
          : "bg-transparent text-gray-900 border-2 border-gray-400 hover:bg-gray-50 hover:border-gray-600 focus:ring-gray-400"
      }
    `,

    ghost: `
      ${
        isDark
          ? "bg-transparent text-gray-300 hover:bg-white/10 hover:text-white focus:ring-white/20"
          : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:ring-gray-400"
      }
    `,

    success: `
      ${
        isDark
          ? "bg-green-500 text-white hover:bg-green-400 focus:ring-green-500/40 shadow-lg shadow-green-500/30"
          : "bg-green-600 text-white hover:bg-green-700 focus:ring-green-600/40 shadow-lg shadow-green-600/30"
      }
      font-bold
    `,
  };

  return (
    <button
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${className}
      `}
      disabled={disabled}
      {...props}
    />
  );
};
