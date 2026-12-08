"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePublicGames } from "@/hooks/game/usePublicGames";
import { useGameStore } from "@/store/useGameStore";
import CategoryCard from "./CategoryCard";

export default function CategorySelection() {
  const router = useRouter();
  const { plans, isLoading } = usePublicGames();
  const selectedGame   = useGameStore((s) => s.selectedGame);
  const selectCategory = useGameStore((s) => s.selectCategory);
  const deselectGame   = useGameStore((s) => s.deselectGame);

  // Guard: redirect if state is missing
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

  // Derive unique active categories from plans for the selected game
  const categoriesMap = new Map<number, any>();
  plans
    .filter((p: any) => p.gameId === selectedGame.id && p.active)
    .forEach((p: any) => {
      if (p.category?.active) categoriesMap.set(p.category.id, p.category);
    });
  const categories = Array.from(categoriesMap.values());

  /**
   * Smart routing: check if a category has active subcategories with plans.
   * If yes → go to /game/subcategory.
   * If no  → skip directly to /game/plan.
   */
  const hasSubcategories = (category: any): boolean => {
    return plans.some(
      (p: any) =>
        p.gameId === selectedGame.id &&
        p.categoryId === category.id &&
        p.active &&
        p.subcategory?.active
    );
  };

  const handleSelectCategory = (category: any) => {
    selectCategory(category);
    if (hasSubcategories(category)) {
      router.push("/game/subcategory");
    } else {
      router.push("/game/plan");
    }
  };

  const handleBack = () => {
    deselectGame();
    router.push("/game");
  };

  return (
    <div className="relative min-h-[75vh] w-full px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center select-none overflow-x-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#8c52ff]/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center">
        {/* Back button */}
        <div className="w-full flex justify-start mb-6 z-10">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/60 transition-all hover:bg-white/[0.08] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a Juegos
          </button>
        </div>

        {/* Header */}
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

        {/* Category grid */}
        <div className="w-full relative z-10">
          {categories.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/30 max-w-sm mx-auto">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">📁</div>
              <p className="text-sm font-bold tracking-wide text-white/40">Sin categorías activas</p>
              <p className="text-xs text-white/20 mt-1">Este juego no tiene planes configurados.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {categories.map((category, idx) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  index={idx}
                  onSelect={handleSelectCategory}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
