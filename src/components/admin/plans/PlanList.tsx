"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCw, Zap, DollarSign, Disc } from "lucide-react";
import Link from "next/link";

interface PlanListProps {
  state: {
    plans: any[];
    loading: boolean;
  };
  actions: {
    startEdit: (plan: any) => void;
    handleDelete: (id: number) => void;
  };
}

export default function PlanList({ state, actions }: PlanListProps) {
  const { plans, loading } = state;
  const { startEdit, handleDelete } = actions;

  return (
    <div className="flex flex-col gap-5 h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold uppercase tracking-widest text-white/50">
          Planes Registrados
        </h2>

        <span className="flex items-center gap-1.5 text-xs font-bold text-[#ff74c3]">
          <Zap className="h-4 w-4" />
          {plans.length} {plans.length === 1 ? "plan" : "planes"}
        </span>
      </div>

      <div className="flex-1 rounded-[32px] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-2xl min-h-[300px]">
        {loading ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 text-white/30">
            <RotateCw className="h-8 w-8 animate-spin" />
            <p className="text-xs font-bold tracking-widest uppercase">Cargando planes...</p>
          </div>
        ) : plans.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/20">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">
              💎
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide text-white/40">No hay planes registrados</p>
              <p className="text-xs text-white/20 mt-1">Registra tu primer plan usando el formulario</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AnimatePresence>
              {plans.map((plan) => (
                <Link key={plan.id} href={`/admin/prizes?planId=${plan.id}`} className="block">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -3 }}
                    className="group flex flex-col gap-4 rounded-2xl border border-white/8 bg-white/[0.035] p-5 transition-all hover:border-white/15 hover:bg-white/[0.06] cursor-pointer"
                    style={{
                      boxShadow: plan.active ? "0 0 25px rgba(255,116,195,.04)" : "none",
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-transform group-hover:scale-110"
                        style={{
                          background: plan.active ? "rgba(140,82,255,0.12)" : "rgba(255,255,255,0.05)",
                          border: plan.active ? "1px solid rgba(140,82,255,0.2)" : "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        💎
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          plan.active
                            ? "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,.15)]"
                            : "bg-white/5 border border-white/10 text-white/40"
                        }`}
                      >
                        {plan.active ? "Activo" : "Inactivo"}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-black">{plan.name}</p>
                        <span className="text-[10px] text-[#ff74c3] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shrink-0">
                          Premios &rarr;
                        </span>
                      </div>

                      {/* Associated entities info */}
                      <div className="mt-2 flex flex-col gap-0.5 text-[10px] text-white/40">
                        {plan.game && (
                          <p className="truncate">
                            <span className="font-bold text-[#8c52ff]">Juego:</span> {plan.game.name}
                          </p>
                        )}
                        {plan.category && (
                          <p className="truncate">
                            <span className="font-bold text-[#ff74c3]">Cat:</span> {plan.category.name}
                          </p>
                        )}
                        {plan.subcategory && (
                          <p className="truncate">
                            <span className="font-bold text-[#ff74c3]">Subcat:</span> {plan.subcategory.name}
                          </p>
                        )}
                      </div>

                      {/* Financial info with actions */}
                      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 text-[11px] font-bold text-[#ff74c3]">
                            <DollarSign className="h-3.5 w-3.5" />
                            {Number(plan.price).toFixed(2)}
                          </span>
                          <span className="h-3 w-px bg-white/10" />
                          <span className="flex items-center gap-1 text-[11px] font-bold text-white/60">
                            <Disc className="h-3.5 w-3.5 text-[#8c52ff]" />
                            {plan.spinsCount} {plan.spinsCount === 1 ? "giro" : "giros"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              startEdit(plan);
                            }}
                            className="rounded-lg bg-white/[0.03] border border-white/5 p-1.5 text-xs font-bold text-white/40 transition-all hover:bg-white/[0.08] hover:text-white/80 cursor-pointer"
                            title="Editar plan"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleDelete(plan.id);
                            }}
                            className="rounded-lg bg-red-500/5 border border-red-500/10 p-1.5 text-xs font-bold text-red-400/50 transition-all hover:bg-red-500/15 hover:text-red-400 cursor-pointer"
                            title="Eliminar plan"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
