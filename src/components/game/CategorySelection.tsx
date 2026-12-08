"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePublicGames } from "@/hooks/game/usePublicGames";
import { useGameStore } from "@/store/useGameStore";

export default function CategorySelection() {
  const router = useRouter();
  const { plans, isLoading } = usePublicGames();
  const selectedGame = useGameStore((s) => s.selectedGame);
  const selectCategory = useGameStore((s) => s.selectCategory);
  const deselectGame = useGameStore((s) => s.deselectGame);

  // Redirect if no game is selected (e.g. direct URL access with no sessionStorage)
  useEffect(() => {
    if (!isLoading && !selectedGame) {
      router.replace("/game");
    }
  }, [isLoading, selectedGame, router]);

  if (isLoading || !selectedGame) {
    return (
      <div className="relative min-h-[75vh] w-full flex flex-col items-center justify-center">
        <RotateCw className="h-10 w-10 animate-spin text-[#ff74c3]" />
      </div>
    );
  }

  // Extract unique active categories from plans for selected game
  const gamePlans = plans.filter(
    (p: any) => p.gameId === selectedGame.id && p.active
  );
  const categoriesMap = new Map();
  gamePlans.forEach((plan: any) => {
    if (plan.category && plan.category.active) {
      categoriesMap.set(plan.category.id, plan.category);
    }
  });
  const categories = Array.from(categoriesMap.values());

  const handleSelectCategory = (category: any) => {
    selectCategory(category);
    router.push("/game/plan");
  };

  return (
    <div className="relative min-h-[75vh] w-full px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center select-none overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#8c52ff]/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center">
        <div className="w-full flex justify-start mb-6 z-10">
          <button
            onClick={() => {
              deselectGame();
              router.push("/game");
            }}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/60 transition-all hover:bg-white/[0.08] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a Juegos
          </button>
        </div>

        <div className="relative z-10 w-full flex flex-col items-center text-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ff74c3]/30 bg-[#ff74c3]/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#ff74c3] mb-4"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Juego: {selectedGame.name}
          </motion.div>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent uppercase">
            Categorías Disponibles
          </h1>

          <p className="mt-4 max-w-lg text-sm text-white/50 leading-relaxed font-medium">
            Selecciona una temática de juego para ver los planes de spins y girar la ruleta.
          </p>
        </div>

        <div className="w-full relative z-10">
          {categories.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/30 max-w-sm mx-auto">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">
                📁
              </div>
              <p className="text-sm font-bold tracking-wide text-white/40">Sin categorías activas</p>
              <p className="text-xs text-white/20 mt-1">Este juego no tiene planes configurados.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {categories.map((category: any, idx: number) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 rounded-[24px] bg-gradient-to-r from-[#8c52ff]/20 to-[#ff74c3]/20 opacity-0 blur-md transition-all duration-300 group-hover:opacity-100" />
                  <div
                    onClick={() => handleSelectCategory(category)}
                    className="relative block overflow-hidden rounded-[22px] border border-white/5 bg-[#0f091c] p-6 transition-all duration-300 group-hover:border-white/15 group-hover:bg-[#170e2a] h-full cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff74c3]/10 border border-[#ff74c3]/20 text-lg group-hover:scale-110 transition-transform">
                        📁
                      </div>
                      <span className="text-[10px] text-[#ff74c3] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        Ingresar &rarr;
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-black uppercase text-white tracking-wide group-hover:text-[#ff74c3] transition-colors truncate">
                        {category.name}
                      </h3>
                      <p className="text-[10px] font-mono tracking-wider text-white/30 uppercase mt-1 truncate">
                        {category.slug}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
