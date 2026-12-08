"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { RotateCw, Play, Sparkles, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePublicGames } from "@/hooks/game/usePublicGames";
import { useGameStore } from "@/store/useGameStore";

const coverFlowVariants: Variants = {
  left: {
    x: "-45%",
    scale: 0.8,
    opacity: 1,
    zIndex: 1,
    filter: "blur(1.5px)",
    pointerEvents: "auto",
  },
  center: {
    x: "0%",
    scale: 1,
    opacity: 1,
    zIndex: 3,
    filter: "blur(0px)",
    pointerEvents: "auto",
  },
  right: {
    x: "45%",
    scale: 0.8,
    opacity: 1,
    zIndex: 1,
    filter: "blur(1.5px)",
    pointerEvents: "auto",
  },
  hidden: {
    x: "0%",
    scale: 0.5,
    opacity: 0,
    zIndex: -1,
    filter: "blur(4px)",
    pointerEvents: "none",
  },
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) =>
  Math.abs(offset) * velocity;

export default function GameSelection() {
  const router = useRouter();
  const { games, isLoading, error, refetchGames } = usePublicGames();
  const selectGame = useGameStore((s) => s.selectGame);

  const [[page], setPage] = useState([0, 0]);

  const activeIndex =
    games.length > 0
      ? ((page % games.length) + games.length) % games.length
      : 0;

  const paginate = (newDirection: number) =>
    setPage([page + newDirection, newDirection]);

  const handleDotClick = (index: number) => {
    const diff = index - activeIndex;
    if (diff !== 0) paginate(diff);
  };

  const getCardPositionName = (idx: number) => {
    if (games.length === 1) return idx === activeIndex ? "center" : "hidden";
    if (games.length === 2) {
      if (idx === activeIndex) return "center";
      return idx === (activeIndex + 1) % 2 ? "right" : "left";
    }
    if (idx === activeIndex) return "center";
    if (idx === ((activeIndex - 1 + games.length) % games.length)) return "left";
    if (idx === ((activeIndex + 1) % games.length)) return "right";
    return "hidden";
  };

  return (
    <div className="relative min-h-[75vh] w-full px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center select-none overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#8c52ff]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#8c52ff]/30 bg-[#8c52ff]/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#ff74c3] mb-4"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Salón de Juegos
        </motion.div>

        <h1 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent uppercase">
          Elige tu Destino
        </h1>

        <p className="mt-4 max-w-lg text-sm sm:text-base text-white/50 leading-relaxed font-medium">
          Explora nuestras salas de juego disponibles. Desliza o haz clic en las
          tarjetas laterales para navegar.
        </p>
      </div>

      <div className="relative z-10 w-full max-w-4xl flex-1 flex flex-col items-center justify-center">
        {isLoading ? (
          <div className="flex h-64 flex-col items-center justify-center gap-4 text-white/30">
            <RotateCw className="h-10 w-10 animate-spin text-[#ff74c3]" />
            <p className="text-xs font-bold tracking-widest uppercase">Cargando salas...</p>
          </div>
        ) : error ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-3xl border border-red-500/20 bg-red-500/5 p-6 text-center max-w-md mx-auto">
            <AlertCircle className="h-8 w-8 text-red-400" />
            <h3 className="text-sm font-bold uppercase text-white/80">Error de carga</h3>
            <p className="text-xs text-white/45 leading-relaxed">{error}</p>
            <button
              onClick={() => refetchGames()}
              className="mt-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-xs font-bold hover:bg-white/10 transition-all text-white/80"
            >
              Reintentar
            </button>
          </div>
        ) : games.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/30 max-w-sm mx-auto">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">
              🎮
            </div>
            <p className="text-sm font-bold tracking-wide text-white/40">No hay salas activas</p>
            <p className="text-xs text-white/20 mt-1">Vuelve más tarde o contacta con el administrador.</p>
          </div>
        ) : (
          <div className="relative w-full flex flex-col items-center">
            <div className="relative w-full h-[340px] sm:h-[370px] overflow-visible flex items-center justify-center">
              {games.map((game: any, idx: number) => {
                const position = getCardPositionName(idx);
                const isCenter = position === "center";
                const isLeft = position === "left";
                const isRight = position === "right";

                return (
                  <motion.div
                    key={game.id}
                    variants={coverFlowVariants}
                    animate={position}
                    initial="hidden"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    onClick={() => {
                      if (isLeft) paginate(-1);
                      if (isRight) paginate(1);
                    }}
                    drag={isCenter ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.7}
                    onDragEnd={(e, { offset, velocity }) => {
                      const swipe = swipePower(offset.x, velocity.x);
                      if (swipe < -swipeConfidenceThreshold) paginate(1);
                      else if (swipe > swipeConfidenceThreshold) paginate(-1);
                    }}
                    className={`absolute w-full max-w-sm h-full transition-all duration-300 ${
                      isCenter
                        ? "cursor-default"
                        : "cursor-pointer hover:scale-[0.82] hover:brightness-110"
                    }`}
                  >
                    <div
                      className={`absolute -inset-0.5 rounded-[30px] bg-gradient-to-r from-[#8c52ff]/30 to-[#ff74c3]/30 blur-lg transition-opacity duration-300 ${
                        isCenter ? "opacity-90" : "opacity-30"
                      }`}
                    />
                    <div
                      className={`relative overflow-hidden rounded-[28px] border p-6 sm:p-8 flex flex-col gap-6 h-full justify-between transition-colors duration-300 ${
                        isCenter
                          ? "border-white/15 bg-[#170e2a]"
                          : "border-white/5 bg-[#0f091c]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8c52ff]/10 border border-[#8c52ff]/20 text-2xl">
                          🎮
                        </div>
                        <span className="rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,.15)]">
                          Sala {idx + 1} / {games.length}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-2xl font-black uppercase text-white bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                          {game.name}
                        </h2>
                        <p className="text-[10px] font-mono tracking-wider text-[#ff74c3] font-bold uppercase mt-1.5">
                          Código: {game.code}
                        </p>
                      </div>

                      <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                        <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">
                          LuckySpin Platform
                        </span>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (isCenter) {
                              selectGame(game);
                              router.push("/game/category");
                            }
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#8c52ff]/25 hover:shadow-lg hover:shadow-[#ff74c3]/35 hover:scale-105 transition-all cursor-pointer ${
                            isCenter ? "" : "pointer-events-none opacity-40"
                          }`}
                        >
                          <Play className="h-3.5 w-3.5" />
                          Jugar Ahora
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {games.length > 1 && (
              <>
                <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden md:block z-10">
                  <button
                    onClick={() => paginate(-1)}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:bg-[#8c52ff]/20 hover:border-[#8c52ff]/40 transition-all cursor-pointer shadow-lg backdrop-blur-md"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                </div>
                <div className="absolute -right-12 top-1/2 -translate-y-1/2 hidden md:block z-10">
                  <button
                    onClick={() => paginate(1)}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:bg-[#8c52ff]/20 hover:border-[#8c52ff]/40 transition-all cursor-pointer shadow-lg backdrop-blur-md"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>

                <div className="mt-10 flex items-center justify-center gap-6 z-10">
                  <button
                    onClick={() => paginate(-1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white md:hidden cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-2">
                    {games.map((_: any, index: number) => (
                      <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          index === activeIndex
                            ? "w-6 bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] shadow-[0_0_8px_#8c52ff]"
                            : "w-2 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => paginate(1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white md:hidden cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
