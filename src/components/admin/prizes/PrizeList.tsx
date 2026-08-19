"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCw, Zap, Archive, Flame, AlertCircle } from "lucide-react";

interface PrizeListProps {
  state: {
    prizes: any[];
    loading: boolean;
  };
  actions: {
    startEdit: (prize: any) => void;
    handleDelete: (id: number) => void;
  };
}

export default function PrizeList({ state, actions }: PrizeListProps) {
  const { prizes, loading } = state;
  const { startEdit, handleDelete } = actions;

  return (
    <div className="flex flex-col gap-5 h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold uppercase tracking-widest text-white/50">
          Premios Registrados
        </h2>

        <span className="flex items-center gap-1.5 text-xs font-bold text-[#ff74c3]">
          <Zap className="h-4 w-4" />
          {prizes.length} {prizes.length === 1 ? "premio" : "premios"}
        </span>
      </div>

      <div className="flex-1 rounded-[32px] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-2xl min-h-[300px]">
        {loading ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 text-white/30">
            <RotateCw className="h-8 w-8 animate-spin" />
            <p className="text-xs font-bold tracking-widest uppercase">Cargando premios...</p>
          </div>
        ) : prizes.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/20">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">
              🎁
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide text-white/40">No hay premios registrados</p>
              <p className="text-xs text-white/20 mt-1">Registra tu primer premio usando el formulario</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AnimatePresence>
              {prizes.map((prize) => (
                <motion.div
                  key={prize.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -3 }}
                  className="group flex flex-col gap-4 rounded-2xl border border-white/8 bg-white/[0.035] p-5 transition-all hover:border-white/15 hover:bg-white/[0.06]"
                  style={{
                    boxShadow: prize.active ? "0 0 25px rgba(255,116,195,.04)" : "none",
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    {/* Prize image preview */}
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b0614]">
                      {prize.imageUrl ? (
                        <img
                          src={prize.imageUrl}
                          alt={prize.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                          onError={(e) => {
                            // Fallback if image fails to load
                            (e.target as HTMLImageElement).src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='gray' stroke-width='2'><rect x='3' y='3' width='18' height='18' rx='2' ry='2'/><circle cx='8.5' cy='8.5' r='1.5'/><polyline points='21 15 16 10 5 21'/></svg>";
                          }}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-lg">🎁</div>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5 items-end grow">
                      <div className="flex items-center gap-1.5">
                        {prize.isLoss && (
                          <span className="rounded-full bg-red-500/10 border border-red-500/25 px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-red-400">
                            Pérdida
                          </span>
                        )}

                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                            prize.active
                              ? "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,.15)]"
                              : "bg-white/5 border border-white/10 text-white/40"
                          }`}
                        >
                          {prize.active ? "Activo" : "Inactivo"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="truncate text-sm font-black">{prize.name}</p>

                    {prize.plan && (
                      <div className="mt-1.5 flex flex-col gap-0.5 text-[10px] uppercase">
                        <p className="text-[#8c52ff] font-bold tracking-wide truncate">
                          Plan: {prize.plan.name}
                        </p>
                        {prize.plan.game && (
                          <p className="text-white/30 truncate">
                            Juego: <span className="text-white/50">{prize.plan.game.name}</span>
                          </p>
                        )}
                        {prize.plan.category && (
                          <p className="text-white/30 truncate">
                            Ruta: <span className="text-[#ff74c3] font-bold">{prize.plan.category.name}</span>
                            {prize.plan.subcategory && (
                              <span className="text-white/50">{" > "}{prize.plan.subcategory.name}</span>
                            )}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1 text-[10px] font-semibold text-white/40">
                          <Archive className="h-3.5 w-3.5 text-[#ff74c3] shrink-0" />
                          Stock: <span className="font-bold text-white">{prize.stock}</span>
                        </span>

                        <span className="h-3 w-px bg-white/10" />

                        <span className="flex items-center gap-1 text-[10px] font-semibold text-white/40">
                          <Flame className="h-3.5 w-3.5 text-[#8c52ff] shrink-0" />
                          Peso: <span className="font-bold text-white">{prize.weight}</span>
                        </span>
                      </div>

                      {/* Edit and Delete Buttons */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(prize)}
                          className="rounded-lg bg-white/[0.03] border border-white/5 p-1.5 text-xs font-bold text-white/40 transition-all hover:bg-white/[0.08] hover:text-white/80 cursor-pointer"
                          title="Editar premio"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(prize.id)}
                          className="rounded-lg bg-red-500/5 border border-red-500/10 p-1.5 text-xs font-bold text-red-400/50 transition-all hover:bg-red-500/15 hover:text-red-400 cursor-pointer"
                          title="Eliminar premio"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
