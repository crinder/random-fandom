"use client";

import React, { useEffect, useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { ArrowLeft, Ticket, CheckCircle2, ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePublicGames } from "@/hooks/game/usePublicGames";
import { useGameStore } from "@/store/useGameStore";

const coverFlowVariants: Variants = {
  left: { x: "-45%", scale: 0.8, opacity: 1, zIndex: 1, filter: "blur(1.5px)", pointerEvents: "auto" },
  center: { x: "0%", scale: 1, opacity: 1, zIndex: 3, filter: "blur(0px)", pointerEvents: "auto" },
  right: { x: "45%", scale: 0.8, opacity: 1, zIndex: 1, filter: "blur(1.5px)", pointerEvents: "auto" },
  hidden: { x: "0%", scale: 0.5, opacity: 0, zIndex: -1, filter: "blur(4px)", pointerEvents: "none" },
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

export default function PlanSelection() {
  const router = useRouter();
  const { plans, isLoading } = usePublicGames();
  const selectedGame = useGameStore((s) => s.selectedGame);
  const selectedCategory = useGameStore((s) => s.selectedCategory);
  const deselectCategory = useGameStore((s) => s.deselectCategory);

  const [purchasedPlan, setPurchasedPlan] = useState<any | null>(null);
  const [[page], setPage] = useState([0, 0]);

  // Redirect if missing state
  useEffect(() => {
    if (!isLoading && (!selectedGame || !selectedCategory)) {
      router.replace(!selectedGame ? "/game" : "/game/category");
    }
  }, [isLoading, selectedGame, selectedCategory, router]);

  if (isLoading || !selectedGame || !selectedCategory) {
    return (
      <div className="relative min-h-[75vh] w-full flex flex-col items-center justify-center">
        <RotateCw className="h-10 w-10 animate-spin text-[#ff74c3]" />
      </div>
    );
  }

  const filteredPlans = plans.filter(
    (p: any) =>
      p.gameId === selectedGame.id &&
      p.categoryId === selectedCategory.id &&
      p.active
  );

  const activeIndex =
    filteredPlans.length > 0
      ? ((page % filteredPlans.length) + filteredPlans.length) % filteredPlans.length
      : 0;

  const paginate = (dir: number) => setPage([page + dir, dir]);

  const handleDotClick = (index: number) => {
    const diff = index - activeIndex;
    if (diff !== 0) paginate(diff);
  };

  const getCardPositionName = (idx: number) => {
    if (filteredPlans.length === 1) return idx === activeIndex ? "center" : "hidden";
    if (filteredPlans.length === 2) {
      if (idx === activeIndex) return "center";
      return idx === (activeIndex + 1) % 2 ? "right" : "left";
    }
    if (idx === activeIndex) return "center";
    if (idx === ((activeIndex - 1 + filteredPlans.length) % filteredPlans.length)) return "left";
    if (idx === ((activeIndex + 1) % filteredPlans.length)) return "right";
    return "hidden";
  };

  return (
    <div className="relative min-h-[75vh] w-full px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center select-none overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#8c52ff]/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center">
        {/* Back Button */}
        <div className="w-full flex justify-start mb-6 z-10">
          <button
            onClick={() => { deselectCategory(); router.push("/game/category"); }}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/60 transition-all hover:bg-white/[0.08] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a Categorías
          </button>
        </div>

        {/* Header */}
        <div className="relative z-10 w-full flex flex-col items-center text-center mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8c52ff]/30 bg-[#8c52ff]/10 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ff74c3]">
              {selectedGame.name}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff74c3]/30 bg-[#ff74c3]/10 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
              {selectedCategory.name}
            </span>
          </div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent uppercase">
            Planes de Spins
          </h1>
          <p className="mt-4 max-w-lg text-sm text-white/50 leading-relaxed font-medium">
            Selecciona el plan que prefieras. Desliza o haz clic en las tarjetas laterales para navegar.
          </p>
        </div>

        {/* Carousel */}
        <div className="w-full relative z-10 flex flex-col items-center justify-center">
          {filteredPlans.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/30 max-w-sm mx-auto">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">🎫</div>
              <p className="text-sm font-bold tracking-wide text-white/40">Sin planes activos</p>
              <p className="text-xs text-white/20 mt-1">No hay planes configurados para esta categoría.</p>
            </div>
          ) : (
            <div className="relative w-full max-w-md flex flex-col items-center">
              <div className="relative w-full h-[340px] sm:h-[370px] overflow-visible flex items-center justify-center">
                {filteredPlans.map((plan: any, idx: number) => {
                  const position = getCardPositionName(idx);
                  const isCenter = position === "center";
                  const isLeft = position === "left";
                  const isRight = position === "right";

                  return (
                    <motion.div
                      key={plan.id}
                      variants={coverFlowVariants}
                      animate={position}
                      initial="hidden"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                      onClick={() => { if (isLeft) paginate(-1); if (isRight) paginate(1); }}
                      drag={isCenter ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.7}
                      onDragEnd={(e, { offset, velocity }) => {
                        const swipe = swipePower(offset.x, velocity.x);
                        if (swipe < -swipeConfidenceThreshold) paginate(1);
                        else if (swipe > swipeConfidenceThreshold) paginate(-1);
                      }}
                      className={`absolute w-full max-w-sm h-full transition-all duration-300 ${isCenter ? "cursor-default" : "cursor-pointer hover:scale-[0.82] hover:brightness-110"}`}
                    >
                      <div className={`absolute -inset-0.5 rounded-[30px] bg-gradient-to-r from-[#8c52ff]/30 to-[#ff74c3]/30 blur-lg transition-opacity duration-300 ${isCenter ? "opacity-90" : "opacity-30"}`} />
                      <div className={`relative overflow-hidden rounded-[26px] border p-6 sm:p-7 flex flex-col justify-between h-full transition-colors duration-300 ${isCenter ? "border-white/15 bg-[#170e2a]" : "border-white/5 bg-[#0f091c]"}`}>
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8c52ff]/10 border border-[#8c52ff]/20 text-2xl">🌀</div>
                            <span className="rounded-full bg-[#8c52ff]/10 border border-[#8c52ff]/20 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#ff74c3]">
                              {plan.spinsCount} {plan.spinsCount === 1 ? "Giro" : "Giros"}
                            </span>
                          </div>
                          <h3 className="text-2xl font-black uppercase text-white tracking-wide truncate">
                            {plan.name}
                          </h3>
                          <p className="mt-4 text-3xl font-black tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                            ${Number(plan.price).toFixed(2)}
                          </p>
                        </div>
                        <div className="border-t border-white/5 pt-4">
                          <button
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (isCenter) setPurchasedPlan(plan); }}
                            className={`w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] py-3 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#8c52ff]/20 hover:shadow-lg hover:shadow-[#ff74c3]/35 hover:scale-[1.03] transition-all cursor-pointer ${isCenter ? "" : "pointer-events-none opacity-40"}`}
                          >
                            <Ticket className="h-4 w-4" />
                            Adquirir Giros
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {filteredPlans.length > 1 && (
                <>
                  <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden md:block z-10">
                    <button onClick={() => paginate(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:bg-[#8c52ff]/20 hover:border-[#8c52ff]/40 transition-all cursor-pointer shadow-lg backdrop-blur-md">
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                  </div>
                  <div className="absolute -right-12 top-1/2 -translate-y-1/2 hidden md:block z-10">
                    <button onClick={() => paginate(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:bg-[#8c52ff]/20 hover:border-[#8c52ff]/40 transition-all cursor-pointer shadow-lg backdrop-blur-md">
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </div>

                  <div className="mt-10 flex items-center justify-center gap-6 z-10">
                    <button onClick={() => paginate(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white md:hidden cursor-pointer">
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-2">
                      {filteredPlans.map((_: any, index: number) => (
                        <button
                          key={index}
                          onClick={() => handleDotClick(index)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${index === activeIndex ? "w-6 bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] shadow-[0_0_8px_#8c52ff]" : "w-2 bg-white/20 hover:bg-white/40"}`}
                        />
                      ))}
                    </div>
                    <button onClick={() => paginate(1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white md:hidden cursor-pointer">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Purchase Modal */}
      <AnimatePresence>
        {purchasedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-[#170e28] p-8 text-center shadow-2xl"
            >
              <div className="pointer-events-none absolute -left-16 -top-16 h-36 w-36 rounded-full bg-[#8c52ff]/10 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-[#ff74c3]/10 blur-2xl" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 mb-6 shadow-[0_0_15px_rgba(16,185,129,.2)]">
                  <CheckCircle2 className="h-8 w-8 animate-bounce" />
                </div>
                <h3 className="text-2xl font-black uppercase text-white tracking-wide">¡Giros Adquiridos!</h3>
                <p className="mt-2 text-sm text-white/50 font-medium">
                  Has comprado el plan <strong className="text-white">{purchasedPlan.name}</strong> en la sala <strong className="text-white">{selectedGame.name}</strong>.
                </p>
                <div className="mt-6 w-full rounded-2xl bg-white/[0.02] border border-white/5 p-4 space-y-2.5 text-xs text-left">
                  <div className="flex justify-between">
                    <span className="text-white/40">Total de Giros:</span>
                    <span className="font-bold text-[#ff74c3]">{purchasedPlan.spinsCount} giros</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-2.5">
                    <span className="text-white/40">Total Pagado:</span>
                    <span className="font-bold text-white">${Number(purchasedPlan.price).toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={() => setPurchasedPlan(null)}
                  className="mt-8 w-full rounded-xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] py-3 text-xs font-black uppercase tracking-widest text-white shadow-md shadow-[#8c52ff]/20 hover:scale-[1.02] transition-all cursor-pointer"
                >
                  Girar Ruleta
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
