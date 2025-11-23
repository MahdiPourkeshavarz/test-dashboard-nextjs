import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">
          {label}
        </label>
        <input
          ref={ref}
          className={`
            w-full px-4 py-3
            bg-gray-50 dark:bg-white/5
            border border-transparent
            rounded-xl
            text-gray-900 dark:text-white
            placeholder-gray-400 dark:placeholder-gray-500
            transition-all duration-200
            focus:bg-white dark:focus:bg-black/40
            focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 focus:outline-none
            ${
              error
                ? "bg-red-50 dark:bg-red-900/10 text-red-900 dark:text-red-100 ring-2 ring-red-500/20"
                : ""
            }
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-xs text-red-500 dark:text-red-400 ml-1 font-medium animate-pulse">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
