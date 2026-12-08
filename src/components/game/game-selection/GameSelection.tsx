"use client";

import { motion } from "framer-motion";
import { RotateCw, Sparkles, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePublicGames } from "@/hooks/game/usePublicGames";
import { useGameStore } from "@/store/useGameStore";
import GameCarousel from "./GameCarousel";

export default function GameSelection() {
  const router = useRouter();
  const { games, isLoading, error, refetchGames } = usePublicGames();
  const selectGame = useGameStore((s) => s.selectGame);

  const handleSelectGame = (game: any) => {
    selectGame(game);
    router.push("/game/category");
  };

  return (
    <div className="relative min-h-[75vh] w-full px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center select-none overflow-x-hidden">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#8c52ff]/10 blur-[120px]" />
      </div>

      {/* Header */}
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
          Explora nuestras salas de juego disponibles. Desliza o haz clic en las tarjetas laterales para navegar.
        </p>
      </div>

      {/* Content */}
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
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">🎮</div>
            <p className="text-sm font-bold tracking-wide text-white/40">No hay salas activas</p>
            <p className="text-xs text-white/20 mt-1">Vuelve más tarde o contacta con el administrador.</p>
          </div>
        ) : (
          <GameCarousel games={games} onSelect={handleSelectGame} />
        )}
      </div>
    </div>
  );
}
