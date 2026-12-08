"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Gift,
  Zap,
  RotateCw,
  Trophy,
  X,
  Crown,
  Star,
  Ticket,
  ArrowLeft,
} from "lucide-react";
import { useLuckySpinManager } from "@/hooks/game/useLuckySpinManager";

export default function LuckySpin() {

  const { state, actions } = useLuckySpinManager();
  const {
    activeSession,
    selectedGame,
    isSpinning,
    prizeWon,
    showModal,
    rotation,
    transitionDuration,
    transitionEase,
    isPlanLoading,
    plan,
    prizesWithColors,
    DISPLAY_ITEMS,
    selectedPrize,
    spinsLeft,
    wonPrizes,
    showPrizesHistoryModal,
  } = state;

  const {
    spin,
    closeModal,
    claimPrize,
    goBack,
    openPrizesHistory,
    closePrizesHistory,
  } = actions;

  if (isPlanLoading || !activeSession || prizesWithColors.length === 0) {
    return (
      <div className="relative min-h-[75vh] w-full flex flex-col items-center justify-center bg-[#090612] text-white">
        <RotateCw className="h-10 w-10 animate-spin text-[#ff74c3]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#090612] text-white">
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#8c52ff]/20 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#ff74c3]/20 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8c52ff]/5 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8 z-10">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={goBack}
              className="mr-2 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/60 transition-all hover:bg-white/[0.08] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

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
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                  LUCKY
                  <span className="bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] bg-clip-text text-transparent">
                    SPIN
                  </span>
                </h1>

                <span className="hidden rounded-full border border-[#ff74c3]/30 bg-[#ff74c3]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#ff9bd4] sm:inline-flex">
                  {selectedGame?.name || "Arcade"}
                </span>
              </div>

              <p className="text-xs text-white/40 sm:text-sm">
                Gira. Gana. Repite.
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Won prizes history button */}
            <button
              onClick={openPrizesHistory}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-2.5 shadow-[0_0_30px_rgba(140,82,255,.08)] backdrop-blur-xl hover:bg-white/[0.1] transition-all cursor-pointer select-none"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8c52ff] to-[#ff74c3] shadow-[0_0_18px_rgba(255,116,195,.25)]">
                <Trophy className="h-4 w-4 text-white" />
              </div>
              <div className="text-left">
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/40 leading-none mb-1">
                  Ganados
                </p>
                <p className="font-black leading-none text-sm">
                  {wonPrizes.length}
                </p>
              </div>
            </button>

            {/* Spins counter */}
            <motion.div
              layout
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-2.5 shadow-[0_0_30px_rgba(140,82,255,.08)] backdrop-blur-xl"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8c52ff] to-[#ff74c3] shadow-[0_0_18px_rgba(255,116,195,.25)]">
                <RotateCw
                  className={`h-4 w-4 ${isSpinning ? "animate-spin" : ""
                    }`}
                />
              </div>

              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/40">
                  Spins
                </p>
                <p className="font-black leading-none">
                  {spinsLeft}{" "}
                  <span className="text-xs font-medium text-white/40">
                    disponibles
                  </span>
                </p>
              </div>
            </motion.div>
          </div>
        </header>

        {/* Game */}
        <section className="flex flex-1 flex-col items-center">
          {/* Small status */}
          <motion.div
            animate={{
              opacity: isSpinning ? [0.5, 1, 0.5] : 1,
            }}
            transition={{
              duration: 1,
              repeat: isSpinning ? Infinity : 0,
            }}
            className="mb-5 flex items-center gap-2 rounded-full border border-[#8c52ff]/20 bg-[#8c52ff]/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c5aaff]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff74c3] shadow-[0_0_8px_#ff74c3]" />
            {isSpinning ? "Girando..." : "¿Cuál será tu premio?"}
          </motion.div>

          {/* Main glass card */}
          <div className="relative w-full max-w-2xl">
            {/* Glow */}
            <div className="absolute -inset-1 rounded-[34px] bg-gradient-to-r from-[#8c52ff]/30 via-[#ff74c3]/25 to-[#8c52ff]/30 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.065] p-4 shadow-2xl backdrop-blur-2xl sm:p-7">
              {/* Top decorative line */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Ticket className="h-4 w-4 text-[#ff74c3]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/40">
                    Máquina de premios
                  </span>
                </div>

                <div className="flex gap-1">
                  {Array.from({ length: plan?.spinsCount || 3 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 w-1.5 rounded-full ${idx < spinsLeft
                        ? "bg-[#ff74c3] shadow-[0_0_7px_#ff74c3]"
                        : "bg-white/15"
                        }`}
                    />
                  ))}
                </div>
              </div>

              {/* Slot frame */}
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-r from-[#8c52ff]/15 to-[#ff74c3]/15 blur-xl" />

                <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#07040d]/80 p-3 shadow-[inset_0_0_40px_rgba(0,0,0,.5)]">
                  {/* Center selection lines */}
                  <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2">
                    <div className="h-[86px] border-y border-[#ff74c3]/40 bg-gradient-to-r from-[#8c52ff]/5 via-[#ff74c3]/10 to-[#8c52ff]/5 shadow-[0_0_25px_rgba(255,116,195,.08)]" />
                  </div>

                  {/* Arrow markers */}
                  <div className="pointer-events-none absolute left-1/2 top-0 z-30 -translate-x-1/2">
                    <div className="h-0 w-0 border-l-[8px] border-r-[8px] border-t-[10px] border-l-transparent border-r-transparent border-t-[#ff74c3] drop-shadow-[0_0_8px_#ff74c3]" />
                  </div>

                  <div className="pointer-events-none absolute bottom-0 left-1/2 z-30 -translate-x-1/2 rotate-180">
                    <div className="h-0 w-0 border-l-[8px] border-r-[8px] border-t-[10px] border-l-transparent border-r-transparent border-t-[#ff74c3] drop-shadow-[0_0_8px_#ff74c3]" />
                  </div>

                  {/* Fade edges */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#07040d] to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#07040d] to-transparent" />

                  {/* Reel */}
                  <div className="relative h-[330px] overflow-hidden rounded-[20px]">
                    <motion.div
                      animate={{ y: -rotation }}
                      transition={{
                        duration: transitionDuration,
                        ease: transitionEase,
                      }}
                      className="absolute inset-x-0 top-0"
                    >
                      {DISPLAY_ITEMS.map((prize: any, index: number) => (
                        <div
                          key={`${prize.id}-${index}`}
                          className="flex h-[90px] items-center justify-center px-5"
                        >
                          <div
                            className="flex h-[72px] w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] px-5"
                            style={{
                              boxShadow: `0 0 35px ${prize.color}12`,
                            }}
                          >
                            {/* Render prize image from Cloudflare R2 */}
                            <div
                              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl overflow-hidden"
                              style={{
                                background: `${prize.color}18`,
                                boxShadow: `0 0 20px ${prize.color}18`,
                              }}
                            >
                              {prize.imageUrl ? (
                                <img
                                  src={prize.imageUrl}
                                  alt={prize.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <span className="text-xl">🎁</span>
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-black">
                                {prize.name}
                              </p>
                              <p className="text-xs text-white/35">
                                {prize.subtitle}
                              </p>
                            </div>

                            <Star
                              className="ml-auto h-4 w-4 shrink-0"
                              style={{ color: prize.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Current prize */}
              <div className="mt-6 text-center">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                  Premio seleccionado
                </p>

                <AnimatePresence mode="wait">
                  {selectedPrize && (
                    <motion.div
                      key={selectedPrize.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-center gap-2"
                    >
                      <span className="text-xl">🎁</span>
                      <span className="text-lg font-black">
                        {selectedPrize.name}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Main button */}
              <motion.button
                whileHover={
                  spinsLeft > 0 && !isSpinning
                    ? {
                      scale: 1.025,
                      boxShadow:
                        "0 0 45px rgba(255,116,195,.35), 0 0 80px rgba(140,82,255,.2)",
                    }
                    : {}
                }
                whileTap={
                  spinsLeft > 0 && !isSpinning ? { scale: 0.97 } : {}
                }
                onClick={spin}
                disabled={isSpinning || spinsLeft <= 0}
                className="group relative mt-7 flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] px-6 py-4 font-black tracking-wide text-white shadow-[0_10px_35px_rgba(140,82,255,.25)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
              >
                <motion.div
                  animate={{ x: ["-120%", "120%"] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-white/20 blur-md"
                />

                {isSpinning ? (
                  <>
                    <RotateCw className="relative h-5 w-5 animate-spin" />
                    <span className="relative">GIRANDO...</span>
                  </>
                ) : (
                  <>
                    <Zap className="relative h-5 w-5 transition-transform group-hover:rotate-12" />
                    <span className="relative">
                      {spinsLeft > 0 ? "GIRAR AHORA" : "SIN GIROS"}
                    </span>
                  </>
                )}
              </motion.button>

              <p className="mt-3 text-center text-[10px] text-white/25">
                Cada giro consume 1 spin disponible
              </p>
            </div>
          </div>

          {/* Prize quick list */}
          <div className="mt-8 w-full max-w-2xl">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/40">
                  Premios disponibles
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#ff74c3]">
                <Gift className="h-3.5 w-3.5" />
                {prizesWithColors.length} premios
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {prizesWithColors.map((prize: any) => (
                <motion.div
                  key={prize.id}
                  whileHover={{ y: -3 }}
                  className="group rounded-2xl border border-white/8 bg-white/[0.04] p-3 text-center backdrop-blur-xl transition-colors hover:border-white/15 hover:bg-white/[0.07]"
                >
                  <div
                    className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden text-xl transition-transform group-hover:scale-110"
                    style={{
                      background: `${prize.color}12`,
                      boxShadow: `0 0 20px ${prize.color}10`,
                    }}
                  >
                    {prize.imageUrl ? (
                      <img
                        src={prize.imageUrl}
                        alt={prize.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span>🎁</span>
                    )}
                  </div>

                  <p className="truncate text-[10px] font-bold text-white/70">
                    {prize.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer stats */}
          <div className="mt-7 flex items-center gap-5 text-[10px] font-medium text-white/25">
            <span className="flex items-center gap-1.5">
              <Trophy className="h-3.5 w-3.5 text-[#8c52ff]" />
              Premios instantáneos
            </span>

            <span className="h-1 w-1 rounded-full bg-white/15" />

            <span className="flex items-center gap-1.5">
              <Crown className="h-3.5 w-3.5 text-[#ff74c3]" />
              Modo VIP
            </span>
          </div>
        </section>
      </main>

      {/* Win modal */}
      <AnimatePresence>
        {showModal && prizeWon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            onClick={closeModal}
          >
            {/* Confetti / particles */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 35 }).map((_, index) => (
                <motion.div
                  key={index}
                  initial={{
                    x: "50vw",
                    y: "45vh",
                    opacity: 1,
                    scale: 0,
                  }}
                  animate={{
                    x: `${Math.random() * 100}vw`,
                    y: `${Math.random() * 100}vh`,
                    opacity: 0,
                    scale: Math.random() * 1.5 + 0.5,
                    rotate: Math.random() * 720,
                  }}
                  transition={{
                    duration: 1.5 + Math.random() * 1.2,
                    ease: "easeOut",
                  }}
                  className="absolute h-2 w-2 rounded-full"
                  style={{
                    background:
                      index % 2 === 0 ? "#8c52ff" : "#ff74c3",
                    boxShadow:
                      index % 2 === 0
                        ? "0 0 10px #8c52ff"
                        : "0 0 10px #ff74c3",
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 30 }}
              transition={{ type: "spring", damping: 18, stiffness: 240 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-[30px] border border-white/15 bg-[#110b1b]/95 p-6 text-center shadow-[0_0_100px_rgba(140,82,255,.3)] backdrop-blur-2xl"
            >
              <button
                onClick={closeModal}
                className="absolute right-4 top-4 rounded-full p-2 text-white/30 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <motion.div
                animate={{
                  rotate: [0, -8, 8, -4, 4, 0],
                  scale: [1, 1.12, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                }}
                className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[28px] border border-[#ff74c3]/30 bg-gradient-to-br from-[#8c52ff]/20 to-[#ff74c3]/20 text-5xl shadow-[0_0_45px_rgba(255,116,195,.2)] overflow-hidden"
              >
                {prizeWon.imageUrl ? (
                  <img
                    src={prizeWon.imageUrl}
                    alt={prizeWon.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span>🎁</span>
                )}
              </motion.div>

              <div className="mb-2 flex items-center justify-center gap-2">
                <Sparkles className="h-4 w-4 text-[#ff74c3]" />
                <span className="text-xs font-black uppercase tracking-[0.2em] text-[#ff74c3]">
                  ¡Ganaste!
                </span>
                <Sparkles className="h-4 w-4 text-[#8c52ff]" />
              </div>

              <h2 className="text-3xl font-black tracking-tight">
                {prizeWon.name}
              </h2>

              <p className="mt-2 text-sm text-white/40">
                {prizeWon.subtitle}. ¡Felicidades, este premio es tuyo!
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2">
                <button
                  onClick={claimPrize}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] px-4 py-3 text-sm font-black shadow-[0_8px_25px_rgba(140,82,255,.2)] transition-transform hover:scale-[1.02] active:scale-[.98]"
                >
                  <Gift className="h-4 w-4" />
                  Reclamar
                </button>

                <button
                  onClick={() => {
                    closeModal();

                    if (spinsLeft > 0) {
                      window.setTimeout(() => {
                        spin();
                      }, 200);
                    }
                  }}
                  disabled={spinsLeft <= 0}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white/80 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <RotateCw className="h-4 w-4" />
                  Girar otra vez
                </button>
              </div>

              <p className="mt-4 text-[10px] font-medium text-white/25">
                {spinsLeft > 0
                  ? `Te quedan ${spinsLeft} giros`
                  : "Has utilizado todos tus giros"}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Won Prizes History Modal */}
      <AnimatePresence>
        {showPrizesHistoryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={closePrizesHistory}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-[30px] border border-white/10 bg-[#110b1b]/95 p-6 shadow-[0_0_80px_rgba(140,82,255,.15)] backdrop-blur-2xl"
            >
              {/* Close Button */}
              <button
                onClick={closePrizesHistory}
                className="absolute right-4 top-4 rounded-full p-2 text-white/30 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Title */}
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="h-5 w-5 text-[#ff74c3]" />
                <h3 className="text-xl font-black uppercase tracking-wide text-white">
                  Tus Premios Ganados
                </h3>
              </div>

              {/* List */}
              <div className="max-h-[300px] overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                {wonPrizes.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center text-white/20 font-medium">
                    <Gift className="h-10 w-10 mb-2 opacity-50 text-[#ff74c3]" />
                    <p className="text-sm font-bold">Aún no tienes premios ganados</p>
                    <p className="text-xs">¡Gira la ruleta para ganar!</p>
                  </div>
                ) : (
                  wonPrizes.map((sp: any, idx: number) => {
                    const prize = sp.prize;
                    if (!prize) return null;
                    return (
                      <div
                        key={`${sp.id}-${idx}`}
                        className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 hover:bg-white/[0.05] transition-all"
                      >
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl overflow-hidden"
                          style={{
                            background: idx % 2 === 0 ? "#8c52ff15" : "#ff74c315",
                            boxShadow: idx % 2 === 0 ? "0 0 10px #8c52ff10" : "0 0 10px #ff74c310",
                          }}
                        >
                          {prize.imageUrl ? (
                            <img
                              src={prize.imageUrl}
                              alt={prize.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="text-lg">🎁</span>
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-black text-white">
                            {prize.name}
                          </p>
                          <p className="text-xs text-white/40 font-medium">
                            {prize.isLoss ? "Siga participando" : "Premio Reclamado"}
                          </p>
                        </div>

                        <span className="ml-auto text-[10px] text-white/20 font-bold">
                          #{wonPrizes.length - idx}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Bottom Action Button */}
              <button
                onClick={closePrizesHistory}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#8c52ff]/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              >
                Cerrar Historial
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
