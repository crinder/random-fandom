"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Trophy, Crown } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#090612] text-white font-sans">
      {/* Background Neon glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#8c52ff]/15 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#ff74c3]/15 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8c52ff]/5 blur-[100px]" />

        {/* Thin Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 15px rgba(140,82,255,.25)",
                  "0 0 35px rgba(255,116,195,.45)",
                  "0 0 15px rgba(140,82,255,.25)",
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] backdrop-blur-xl"
            >
              <Sparkles className="h-6 w-6 text-[#ff74c3]" />
            </motion.div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] bg-clip-text text-transparent">
                  ADMIN PANEL
                </h1>
              </div>

              <p className="text-xs text-white/40 sm:text-sm">
                Administración y configuración general de la plataforma.
              </p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1">
          {children}
        </div>

        {/* Footer info */}
        <footer className="mt-12 flex items-center justify-center gap-5 text-[10px] font-medium text-white/20">
          <span className="flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5 text-[#8c52ff]" />
            Premios Disponibles
          </span>
          <span className="h-1 w-1 rounded-full bg-white/10" />
          <span className="flex items-center gap-1.5">
            <Crown className="h-3.5 w-3.5 text-[#ff74c3]" />
            Catálogo LuckySpin
          </span>
        </footer>
      </div>
    </div>
  );
}
