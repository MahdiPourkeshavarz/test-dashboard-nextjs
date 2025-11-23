"use client";

import { useThemeStore } from "@/store/store";
import { useDashboardData, User } from "../../hooks/useDashboardData";
import { Card } from "../ui/Card";

export function DashboardContent() {
  const { data: users, isLoading, isError, error } = useDashboardData();
  const { isDark } = useThemeStore();

  return (
    <div
      className={`
        min-h-screen transition-all duration-700
        ${
          isDark
            ? "bg-gradient-to-br from-black via-zinc-950 to-neutral-950"
            : "bg-gradient-to-br from-gray-50 via-white to-zinc-50"
        }
      `}
    >
      {isDark && (
        <div className="fixed inset-0 opacity-30 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:40px_40px]" />
        </div>
      )}

      <div className="relative z-10 pb-20 pt-8">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center space-y-6">
              <div className="w-16 h-16 border-4 border-gray-400 border-t-blue-500 rounded-full animate-spin mx-auto" />
              <p
                className={`text-lg font-medium ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Loading Members...
              </p>
            </div>
          </div>
        ) : isError ? (
          <div className="flex items-center justify-center min-h-screen">
            <div
              className={`
                max-w-md p-10 rounded-3xl border backdrop-blur-xl text-center space-y-5
                ${
                  isDark
                    ? "bg-red-900/20 border-red-800/50 text-red-300"
                    : "bg-red-50 border-red-200 text-red-700"
                }
              `}
            >
              <p
                className={`text-3xl font-bold ${
                  isDark ? "text-red-400" : "text-red-600"
                }`}
              >
                Connection Failed
              </p>
              <p className="text-sm opacity-80">
                {error?.message || "Unable to load team members"}
              </p>
            </div>
          </div>
        ) : (
          <>
            <header className="max-w-7xl mx-auto px-6 mb-16 mt-10">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <h1
                    className={`text-5xl md:text-6xl font-black tracking-tight ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Team Members
                  </h1>
                  <p
                    className={`mt-3 text-xl ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    Meet the brilliant minds behind the magic
                  </p>
                </div>

                <div
                  className={`
                    px-6 py-3 rounded-full text-lg font-bold backdrop-blur-xl border shadow-lg
                    ${
                      isDark
                        ? "bg-white/10 border-white/20 text-white shadow-white/10"
                        : "bg-white/80 border-gray-300/70 text-gray-800 shadow-black/10"
                    }
                  `}
                >
                  {users!.length} Active Member{users!.length !== 1 ? "s" : ""}
                </div>
              </div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto px-6">
              {users!.map((user: User) => (
                <Card
                  key={user.id}
                  className="group hover:scale-105 hover:-translate-y-2 transition-all duration-500 shadow-xl hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`
                        w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black
                        ${
                          isDark
                            ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30"
                            : "bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-600/40"
                        }
                      `}
                    >
                      {user.name.charAt(0)}
                    </div>
                    <span
                      className={`text-xs font-mono ${
                        isDark ? "text-gray-500" : "text-gray-400"
                      }`}
                    >
                      #{user.id.toString().padStart(3, "0")}
                    </span>
                  </div>

                  <h2
                    className={`text-2xl font-bold mb-2 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {user.name}
                  </h2>

                  <a
                    href={`mailto:${user.email}`}
                    className={`
                      text-sm block mb-8 transition-all duration-300 hover:underline
                      ${
                        isDark
                          ? "text-gray-400 hover:text-blue-400"
                          : "text-gray-500 hover:text-blue-600"
                      }
                    `}
                  >
                    {user.email}
                  </a>

                  <div
                    className={`pt-6 border-t flex items-center justify-between ${
                      isDark ? "border-white/10" : "border-gray-200"
                    }`}
                  >
                    <span
                      className={`text-xs uppercase tracking-widest font-semibold ${
                        isDark ? "text-gray-500" : "text-gray-400"
                      }`}
                    >
                      Status
                    </span>
                    <span className="flex items-center gap-2 text-sm font-bold text-green-500">
                      <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50" />
                      Online
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
