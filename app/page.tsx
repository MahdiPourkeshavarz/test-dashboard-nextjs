"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useThemeStore } from "@/store/store";

export default function Home() {
  const { isDark } = useThemeStore();

  return (
    <main
      className={`
        min-h-screen flex flex-col justify-center items-center p-8 md:p-12
        transition-all duration-700
        ${isDark ? "bg-black" : "bg-gray-50"}
      `}
    >
      <div className="max-w-3xl text-center space-y-12">
        <div className="space-y-6">
          <h1
            className={`
              text-6xl md:text-8xl font-black tracking-tighter
              ${isDark ? "text-white" : "text-gray-900"}
            `}
          >
            Simplicity.
          </h1>
          <p
            className={`
              text-2xl md:text-3xl max-w-xl mx-auto leading-snug
              ${isDark ? "text-gray-400" : "text-gray-500"}
            `}
          >
            Welcome to your Dashboard — where clarity meets power.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12">
          <Link href="/dashboard">
            <Button className="w-48 h-14 text-lg font-bold shadow-xl">
              View Dashboard
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="secondary"
              className="w-48 h-14 text-lg font-bold shadow-xl"
            >
              Get in Touch
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
