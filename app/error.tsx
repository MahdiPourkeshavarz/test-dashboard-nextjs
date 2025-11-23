/* eslint-disable react/no-unescaped-entities */
"use client";

import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function ErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 bg-gray-50 dark:bg-black transition-colors duration-500">
      <div className="max-w-md w-full text-center space-y-8 p-8 sm:p-10 bg-white dark:bg-gray-900 shadow-xl rounded-xl border border-gray-100 dark:border-gray-800/50">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Page Not Found
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
            Sorry, we couldn't find the page you're looking for. It might have
            been moved or deleted
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link href="/">
            <Button className="w-full sm:w-auto px-6 py-3 shadow-md transition-transform duration-200 active:scale-98">
              Go Back Home
            </Button>
          </Link>

          <Button
            variant="secondary"
            className="w-full sm:w-auto px-6 py-3 transition-colors duration-200"
            onClick={() => window.history.back()}
          >
            Try Previous Page
          </Button>
        </div>
      </div>
    </div>
  );
}
