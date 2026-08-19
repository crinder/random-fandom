"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Plus, RotateCw, Check, AlertCircle } from "lucide-react";
import Link from "next/link";

interface GameFormProps {
  state: {
    code: string;
    name: string;
    active: boolean;
    isPending: boolean;
    formError: string | null;
    formSuccess: string | null;
    editingId: number | null;
  };
  actions: {
    setCode: (val: string) => void;
    setName: (val: string) => void;
    setActive: (val: boolean) => void;
    handleSubmit: (e: React.FormEvent) => void;
    cancelEdit: () => void;
  };
}

export default function GameForm({ state, actions }: GameFormProps) {
  const { code, name, active, isPending, formError, formSuccess, editingId } = state;
  const { setCode, setName, setActive, handleSubmit, cancelEdit } = actions;

  return (
    <div className="relative w-full">
      {/* Glow backing */}
      <div className="absolute -inset-1 rounded-[34px] bg-gradient-to-r from-[#8c52ff]/20 via-[#ff74c3]/15 to-[#8c52ff]/20 blur-xl" />

      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.065] p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-[#ff74c3]" />
            <span className="text-sm font-bold uppercase tracking-widest text-white/60">
              {editingId !== null ? "Editar Juego" : "Nuevo Juego"}
            </span>
          </div>
          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-xs font-bold text-white/40 hover:text-white/80 uppercase tracking-widest transition-all cursor-pointer"
            >
              Cancelar
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Code Field */}
          <div className="flex flex-col gap-2">
            <label htmlFor="code" className="text-xs font-bold uppercase tracking-widest text-white/40">
              Código de Juego
            </label>
            <input
              type="text"
              id="code"
              placeholder="Ej. DIAMOND_SPIN"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={isPending}
              className="w-full rounded-2xl border border-white/10 bg-[#07040d]/60 px-5 py-3.5 text-sm font-semibold tracking-wide text-white placeholder-white/20 outline-none transition-all focus:border-[#8c52ff]/60 focus:bg-[#07040d]/90 focus:ring-1 focus:ring-[#8c52ff]/50"
            />
          </div>

          {/* Name Field */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-white/40">
              Nombre del Juego
            </label>
            <input
              type="text"
              id="name"
              placeholder="Ej. Ruleta Diamante VIP"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isPending}
              className="w-full rounded-2xl border border-white/10 bg-[#07040d]/60 px-5 py-3.5 text-sm font-semibold tracking-wide text-white placeholder-white/20 outline-none transition-all focus:border-[#8c52ff]/60 focus:bg-[#07040d]/90 focus:ring-1 focus:ring-[#8c52ff]/50"
            />
          </div>

          {/* Active Toggle Field */}
          <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-[#07040d]/30 px-5 py-3.5">
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                Estado Activo
              </span>
              <span className="text-[10px] text-white/35">
                Determina si el juego estará visible
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActive(!active)}
              disabled={isPending}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none ${
                active ? "bg-[#ff74c3] shadow-[0_0_10px_#ff74c3]" : "bg-white/10"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  active ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Feedback Alerts */}
          <AnimatePresence mode="wait">
            {formError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-xs font-medium text-red-400"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </motion.div>
            )}

            {formSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs font-medium text-emerald-400"
              >
                <div className="flex items-center gap-3">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{formSuccess}</span>
                </div>
                
                {editingId === null && (
                  <Link
                    href="/admin/categories"
                    className="mt-1 flex items-center gap-1.5 self-start text-[10px] font-black uppercase tracking-wider text-[#ff74c3] hover:text-[#ff9bd4] transition-all hover:translate-x-1"
                  >
                    Presiona aquí para configurar Categorías &rarr;
                  </Link>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit button */}
          <motion.button
            type="submit"
            disabled={isPending}
            whileHover={
              !isPending
                ? {
                    scale: 1.02,
                    boxShadow:
                      "0 0 35px rgba(255,116,195,.35), 0 0 60px rgba(140,82,255,.15)",
                  }
                : {}
            }
            whileTap={!isPending ? { scale: 0.98 } : {}}
            className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] px-6 py-4 font-black tracking-wider text-white shadow-[0_8px_25px_rgba(140,82,255,.2)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            <motion.div
              animate={{ x: ["-120%", "120%"] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-white/15 blur-md"
            />

            {isPending ? (
              <>
                <RotateCw className="h-4 w-4 animate-spin" />
                <span>{editingId !== null ? "GUARDANDO..." : "CREANDO JUEGO..."}</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" />
                <span>{editingId !== null ? "GUARDAR CAMBIOS" : "REGISTRAR JUEGO"}</span>
              </>
            )}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
