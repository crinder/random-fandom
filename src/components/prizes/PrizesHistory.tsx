"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Gift,
  RotateCw,
  ChevronDown,
  Calendar,
  Gamepad2,
  Play,
  Sparkles,
  Ticket,
} from "lucide-react";
import { usePrizesHistoryManager } from "@/hooks/prizes/usePrizesHistoryManager";

export default function PrizesHistory() {
  const { state, actions } = usePrizesHistoryManager();
  const { sessions, isLoading, expandedSessionId } = state;
  const { toggleSession, handleResumePlay, navigateToGames } = actions;

  if (isLoading) {
    return (
      <div className="min-h-[75vh] w-full flex flex-col items-center justify-center bg-[#0b0614] text-white">
        <RotateCw className="h-10 w-10 animate-spin text-[#ff74c3] mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-white/40">
          Cargando tus premios y sesiones...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0614] text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background neon glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-[#8c52ff]/5 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-[#ff74c3]/5 blur-[120px]" />
      </div>

      <main className="relative max-w-4xl mx-auto z-10">
        {/* Header */}
        <header className="mb-12 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_0_20px_rgba(255,116,195,0.15)]">
            <Trophy className="h-7 w-7 text-[#ff74c3] animate-pulse" />
          </div>
          <h1 className="text-4xl font-black uppercase tracking-tight bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent">
            Mis Premios
          </h1>
          <p className="mt-3 text-sm text-white/50 font-medium max-w-md">
            Consulta el historial de todas tus sesiones de juego, giros y recompensas obtenidas.
          </p>
        </header>

        {/* Sessions list */}
        {sessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center rounded-[32px] border border-white/5 bg-white/[0.02] p-8 max-w-md mx-auto">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-3xl mb-4">
              🎮
            </div>
            <h3 className="text-lg font-bold text-white/70">Aún no tienes partidas</h3>
            <p className="text-xs text-white/30 mt-1 max-w-xs leading-relaxed">
              Compra un plan de giros en cualquiera de nuestras salas y empieza a ganar premios instantáneos.
            </p>
            <button
              onClick={navigateToGames}
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] px-6 py-3 text-xs font-black uppercase tracking-widest text-white shadow-md shadow-[#8c52ff]/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Gamepad2 className="h-4 w-4" />
              Ir a Juegos
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map((session: any) => {
              const isExpanded = expandedSessionId === session.id;
              const hasPrizes = session.sessionPrizes && session.sessionPrizes.length > 0;
              const isFinished = session.status === "FINISHED";

              // Format date
              const formattedDate = new Date(session.created_at).toLocaleDateString("es-ES", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <div
                  key={session.id}
                  className={`overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] shadow-lg backdrop-blur-md transition-all duration-300 ${
                    isExpanded ? "border-[#ff74c3]/30 bg-white/[0.05]" : "hover:border-white/15"
                  }`}
                >
                  {/* Accordion Header */}
                  <div
                    onClick={() => toggleSession(session.id)}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl overflow-hidden"
                        style={{
                          background: isFinished ? "rgba(255,255,255,0.03)" : "rgba(140,82,255,0.15)",
                          border: isFinished ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(140,82,255,0.25)",
                        }}
                      >
                        <Ticket className={`h-6 w-6 ${isFinished ? "text-white/30" : "text-[#8c52ff]"}`} />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center flex-wrap gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#ff74c3]">
                            {session.plan?.game?.name || "Juego"}
                          </span>
                          <span className="text-white/20 text-xs">•</span>
                          <span className="text-white/70 text-xs font-medium">
                            {session.plan?.category?.name || "Categoría"}
                          </span>
                          {session.subcategory && (
                            <>
                              <span className="text-white/20 text-xs">•</span>
                              <span className="text-white/50 text-xs font-medium">
                                {session.subcategory.name}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="text-base font-black uppercase text-white tracking-wide mt-1 truncate">
                          {session.plan?.name || "Plan de giros"}
                        </h3>

                        <div className="flex items-center gap-1.5 text-[10px] text-white/30 mt-1 font-bold">
                          <Calendar className="h-3 w-3" />
                          {formattedDate}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 ml-auto sm:ml-0 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-right">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">
                          Giros Restantes
                        </p>
                        <p className="text-base font-black text-white mt-0.5">
                          {session.spinsRemaining}{" "}
                          <span className="text-xs font-medium text-white/40">
                            / {session.spinsTotal}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Status Badge */}
                        <span
                          className={`hidden sm:inline-flex rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${
                            isFinished
                              ? "border border-white/5 bg-white/5 text-white/40"
                              : "border border-[#8c52ff]/30 bg-[#8c52ff]/10 text-[#c5aaff] shadow-[0_0_10px_rgba(140,82,255,0.1)]"
                          }`}
                        >
                          {isFinished ? "Finalizado" : "Activo"}
                        </span>

                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="h-8 w-8 flex items-center justify-center rounded-lg border border-white/5 bg-white/[0.02]"
                        >
                          <ChevronDown className="h-4 w-4 text-white/40" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="border-t border-white/5 p-6 bg-black/20 space-y-5">
                          {/* Active session warning & resume play button */}
                          {!isFinished && (
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#ff74c3]/20 bg-[#ff74c3]/5 p-4">
                              <div className="flex items-center gap-3">
                                <Sparkles className="h-5 w-5 text-[#ff74c3]" />
                                <div className="text-left">
                                  <p className="text-xs font-bold text-white">
                                    ¡Tienes {session.spinsRemaining} giros pendientes en esta sesión!
                                  </p>
                                  <p className="text-[10px] text-white/50 mt-0.5">
                                    Puedes reanudar tu juego y seguir ganando premios.
                                  </p>
                                </div>
                              </div>

                              <button
                                onClick={() => handleResumePlay(session)}
                                className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] px-4 py-2 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#8c52ff]/10 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto"
                              >
                                <Play className="h-3.5 w-3.5 shrink-0" />
                                Jugar Ahora
                              </button>
                            </div>
                          )}

                          {/* Prizes won listing */}
                          <div>
                            <h4 className="text-[11px] font-black uppercase tracking-widest text-white/40 mb-3">
                              Premios Obtenidos ({session.sessionPrizes?.length || 0})
                            </h4>

                            {!hasPrizes ? (
                              <div className="text-center py-6 text-white/20 border border-dashed border-white/5 rounded-2xl">
                                <p className="text-xs font-medium">Aún no has ganado ningún premio en esta sesión.</p>
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {session.sessionPrizes.map((sp: any, idx: number) => {
                                  const prize = sp.prize;
                                  if (!prize) return null;
                                  return (
                                    <div
                                      key={`${sp.id}-${idx}`}
                                      className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-3 hover:bg-white/[0.04] transition-all"
                                    >
                                      <div
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg overflow-hidden"
                                        style={{
                                          background: idx % 2 === 0 ? "rgba(140,82,255,0.08)" : "rgba(255,116,195,0.08)",
                                          border: idx % 2 === 0 ? "1px solid rgba(140,82,255,0.15)" : "1px solid rgba(255,116,195,0.15)",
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
                                        <p className="truncate text-xs font-black text-white">
                                          {prize.name}
                                        </p>
                                        <p className="text-[10px] text-white/30 mt-0.5">
                                          {prize.isLoss ? "Siga participando" : "Premio Reclamado"}
                                        </p>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
