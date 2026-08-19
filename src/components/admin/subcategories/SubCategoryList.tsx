"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCw, Zap } from "lucide-react";

interface SubCategoryListProps {
  state: {
    subcategories: any[];
    loading: boolean;
  };
  actions: {
    startEdit: (subcat: any) => void;
    handleDelete: (id: number) => void;
  };
}

export default function SubCategoryList({ state, actions }: SubCategoryListProps) {
  const { subcategories, loading } = state;
  const { startEdit, handleDelete } = actions;

  return (
    <div className="flex flex-col gap-5 h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold uppercase tracking-widest text-white/50">
          Subcategorías Registradas
        </h2>

        <span className="flex items-center gap-1.5 text-xs font-bold text-[#ff74c3]">
          <Zap className="h-4 w-4" />
          {subcategories.length} {subcategories.length === 1 ? "subcategoría" : "subcategorías"}
        </span>
      </div>

      <div className="flex-1 rounded-[32px] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-2xl min-h-[300px]">
        {loading ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 text-white/30">
            <RotateCw className="h-8 w-8 animate-spin" />
            <p className="text-xs font-bold tracking-widest uppercase">Cargando catálogo...</p>
          </div>
        ) : subcategories.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/20">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">
              📂
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide text-white/40">No hay subcategorías registradas</p>
              <p className="text-xs text-white/20 mt-1">Registra tu primera subcategoría usando el formulario</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AnimatePresence>
              {subcategories.map((subcat) => (
                <motion.div
                  key={subcat.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -3 }}
                  className="group flex flex-col gap-4 rounded-2xl border border-white/8 bg-white/[0.035] p-5 transition-all hover:border-white/15 hover:bg-white/[0.06]"
                  style={{
                    boxShadow: subcat.active ? "0 0 25px rgba(255,116,195,.04)" : "none",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-transform group-hover:scale-110"
                      style={{
                        background: subcat.active ? "rgba(140,82,255,0.12)" : "rgba(255,255,255,0.05)",
                        border: subcat.active ? "1px solid rgba(140,82,255,0.2)" : "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      📁
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                        subcat.active
                          ? "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,.15)]"
                          : "bg-white/5 border border-white/10 text-white/40"
                      }`}
                    >
                      {subcat.active ? "Activa" : "Inactiva"}
                    </span>
                  </div>

                  <div>
                    <p className="truncate text-sm font-black">{subcat.name}</p>
                    
                    {/* Display parent category if loaded */}
                    {subcat.category && (
                      <p className="text-[10px] text-[#ff74c3] font-bold tracking-wide mt-1 uppercase">
                        Cat: {subcat.category.name}
                      </p>
                    )}
                  </div>

                  {/* Footer Row with Slug and Edit/Delete buttons */}
                  <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
                    <p className="text-[10px] font-mono tracking-wider text-white/30 truncate max-w-[125px]">
                      Slug: {subcat.slug}
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => startEdit(subcat)}
                        className="rounded-lg bg-white/[0.03] border border-white/5 p-1.5 text-xs font-bold text-white/40 transition-all hover:bg-white/[0.08] hover:text-white/80 cursor-pointer"
                        title="Editar subcategoría"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(subcat.id)}
                        className="rounded-lg bg-red-500/5 border border-red-500/10 p-1.5 text-xs font-bold text-red-400/50 transition-all hover:bg-red-500/15 hover:text-red-400 cursor-pointer"
                        title="Eliminar subcategoría"
                      >
                        🗑️
                      </button>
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
