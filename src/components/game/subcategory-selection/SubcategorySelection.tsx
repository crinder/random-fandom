"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePublicGames } from "@/hooks/game/usePublicGames";
import { useGameStore } from "@/store/useGameStore";
import SubcategoryCard from "./SubcategoryCard";

export default function SubcategorySelection() {
  const router = useRouter();
  const { plans, isLoading } = usePublicGames();
  const selectedGame      = useGameStore((s) => s.selectedGame);
  const selectedCategory  = useGameStore((s) => s.selectedCategory);
  const selectSubcategory = useGameStore((s) => s.selectSubcategory);
  const deselectCategory  = useGameStore((s) => s.deselectCategory);

  // Guard: redirect if state is missing
  useEffect(() => {
    if (!isLoading) {
      if (!selectedGame)     router.replace("/game");
      else if (!selectedCategory) router.replace("/game/category");
    }
  }, [isLoading, selectedGame, selectedCategory, router]);

  if (isLoading || !selectedGame || !selectedCategory) {
    return (
      <div className="relative min-h-[75vh] w-full flex flex-col items-center justify-center">
        <RotateCw className="h-10 w-10 animate-spin text-[#ff74c3]" />
      </div>
    );
  }

  // Derive active subcategories from plans for the selected game + category
  const subcategoriesMap = new Map<number, any>();
  plans
    .filter(
      (p: any) =>
        p.gameId === selectedGame.id &&
        p.categoryId === selectedCategory.id &&
        p.active &&
        p.subcategory?.active
    )
    .forEach((p: any) => {
      if (p.subcategory) subcategoriesMap.set(p.subcategory.id, p.subcategory);
    });
  const subcategories = Array.from(subcategoriesMap.values());

  // Check if there is a general plan without subcategory for this selection
  const hasGeneralPlan = plans.some(
    (p: any) =>
      p.gameId === selectedGame.id &&
      p.categoryId === selectedCategory.id &&
      p.active &&
      !p.subcategoryId
  );

  // Prepend virtual "General / Aleatorio" card if general plan is available
  const displaySubcategories = [...subcategories];
  if (hasGeneralPlan && subcategories.length > 0) {
    displaySubcategories.unshift({
      id: -1,
      name: "General / Aleatorio",
      slug: "random",
      active: true,
    });
  }

  const handleBack = () => {
    deselectCategory();
    router.push("/game/category");
  };

  const handleSelectSubcategory = (subcategory: any) => {
    selectSubcategory(subcategory);
    router.push("/game/plan");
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
            Volver a Categorías
          </button>
        </div>

        {/* Header */}
        <div className="relative z-10 w-full flex flex-col items-center text-center mb-10">
          {/* Breadcrumb tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8c52ff]/30 bg-[#8c52ff]/10 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ff74c3]">
              {selectedGame.name}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff74c3]/20 bg-[#ff74c3]/5 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white/70">
              {selectedCategory.name}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#8c52ff]/30 bg-[#8c52ff]/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#8c52ff] mb-4"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Elige la Temática
          </motion.div>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent uppercase">
            Subcategorías
          </h1>

          <p className="mt-4 max-w-lg text-sm text-white/50 leading-relaxed font-medium">
            Afina tu elección seleccionando la temática específica con la que deseas jugar.
          </p>
        </div>

        {/* Subcategory grid */}
        <div className="w-full relative z-10">
          {displaySubcategories.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/30 max-w-sm mx-auto">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">🗂️</div>
              <p className="text-sm font-bold tracking-wide text-white/40">Sin subcategorías activas</p>
              <p className="text-xs text-white/20 mt-1">Esta categoría no tiene subcategorías con planes configurados.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {displaySubcategories.map((sub, idx) => (
                <SubcategoryCard
                  key={sub.id}
                  subcategory={sub}
                  index={idx}
                  onSelect={handleSelectSubcategory}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
