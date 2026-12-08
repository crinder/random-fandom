"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Plus, RotateCw, Check, AlertCircle } from "lucide-react";

interface PrizeFormProps {
  state: {
    plans: any[];
    planId: string;
    name: string;
    imageUrl: string;
    stock: string;
    weight: string;
    isLoss: boolean;
    active: boolean;
    isPending: boolean;
    formError: string | null;
    formSuccess: string | null;
    editingId: number | null;
  };
  actions: {
    setPlanId: (val: string) => void;
    setName: (val: string) => void;
    setImageUrl: (val: string) => void;
    setStock: (val: string) => void;
    setWeight: (val: string) => void;
    setIsLoss: (val: boolean) => void;
    setActive: (val: boolean) => void;
    handleSubmit: (e: React.FormEvent) => void;
    handleFileChange: (file: File | null) => void;
    cancelEdit: () => void;
  };
}

export default function PrizeForm({ state, actions }: PrizeFormProps) {
  const {
    plans,
    planId,
    name,
    imageUrl,
    stock,
    weight,
    isLoss,
    active,
    isPending,
    formError,
    formSuccess,
    editingId,
  } = state;

  const {
    setPlanId,
    setName,
    setImageUrl,
    setStock,
    setWeight,
    setIsLoss,
    setActive,
    handleSubmit,
    handleFileChange,
    cancelEdit,
  } = actions;

  return (
    <div className="relative w-full">
      {/* Glow backing */}
      <div className="absolute -inset-1 rounded-[34px] bg-gradient-to-r from-[#8c52ff]/20 via-[#ff74c3]/15 to-[#8c52ff]/20 blur-xl" />

      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.065] p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-[#ff74c3]" />
            <span className="text-sm font-bold uppercase tracking-widest text-white/60">
              {editingId !== null ? "Editar Premio" : "Nuevo Premio"}
            </span>
          </div>
          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-xs font-bold text-white/40 hover:text-white/80 uppercase tracking-widest transition-all"
            >
              Cancelar
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Plan Selection */}
          <div className="flex flex-col gap-2">
            <label htmlFor="planId" className="text-xs font-bold uppercase tracking-widest text-white/40">
              Plan Asociado
            </label>
            <select
              id="planId"
              value={planId}
              onChange={(e) => setPlanId(e.target.value)}
              disabled={isPending}
              className="w-full rounded-2xl border border-white/10 bg-[#07040d]/60 px-5 py-3.5 text-sm font-semibold tracking-wide text-white outline-none transition-all focus:border-[#8c52ff]/60 focus:bg-[#07040d]/95 focus:ring-1 focus:ring-[#8c52ff]/50 appearance-none"
              style={{
                backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 20px center',
                backgroundSize: '16px'
              }}
            >
              <option value="" className="bg-[#090612] text-white/30">
                Mostrar todos los planes...
              </option>
              {plans.map((p) => (
                <option key={p.id} value={String(p.id)} className="bg-[#090612]">
                  {p.name} - {p.game?.name || 'Juego'} ({p.category?.name || 'Cat'} {p.subcategory ? `/ ${p.subcategory.name}` : ''})
                </option>
              ))}
            </select>
          </div>

          {/* Name Field */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-white/40">
              Nombre del Premio
            </label>
            <input
              type="text"
              id="name"
              placeholder="Ej. iPhone 15 Pro Max"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isPending}
              className="w-full rounded-2xl border border-white/10 bg-[#07040d]/60 px-5 py-3.5 text-sm font-semibold tracking-wide text-white placeholder-white/20 outline-none transition-all focus:border-[#8c52ff]/60 focus:bg-[#07040d]/90 focus:ring-1 focus:ring-[#8c52ff]/50"
            />
          </div>

          {/* Image File Attachment Field */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-white/40">
              Imagen del Premio
            </span>
            <div className="relative">
              <label
                htmlFor="fileInput"
                className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-white/10 bg-[#07040d]/45 p-6 text-center cursor-pointer transition-all hover:border-[#8c52ff]/40 hover:bg-[#07040d]/60 ${
                  imageUrl ? "border-[#ff74c3]/30 bg-[#ff74c3]/5" : ""
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-white/50">
                  📷
                </div>
                <div>
                  <span className="text-xs font-bold text-[#ff74c3] uppercase tracking-wider block">
                    {imageUrl ? "Cambiar Imagen" : "Adjuntar Imagen"}
                  </span>
                  <span className="text-[10px] text-white/30 block mt-1">
                    {imageUrl ? "Imagen adjuntada localmente" : "Formatos soportados: PNG, JPG, WEBP"}
                  </span>
                </div>
              </label>
              <input
                type="file"
                id="fileInput"
                accept="image/*"
                disabled={isPending}
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  handleFileChange(file);
                }}
                className="hidden"
              />
            </div>
            
            {/* Small thumbnail preview inside form */}
            {imageUrl && (
              <div className="mt-1 flex items-center gap-3 rounded-2xl border border-white/5 bg-[#07040d]/20 p-3">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="h-10 w-10 rounded-lg object-cover border border-white/10"
                />
                <span className="text-[10px] text-white/45 truncate">
                  Vista previa de la imagen cargada
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Stock Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="stock" className="text-xs font-bold uppercase tracking-widest text-white/40">
                Stock Inicial
              </label>
              <input
                type="number"
                id="stock"
                placeholder="Ej. 10"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                disabled={isPending}
                className="w-full rounded-2xl border border-white/10 bg-[#07040d]/60 px-5 py-3.5 text-sm font-semibold tracking-wide text-white placeholder-white/20 outline-none transition-all focus:border-[#8c52ff]/60 focus:bg-[#07040d]/90 focus:ring-1 focus:ring-[#8c52ff]/50"
              />
            </div>

            {/* Weight Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="weight" className="text-xs font-bold uppercase tracking-widest text-white/40">
                Peso (Probabilidad)
              </label>
              <input
                type="number"
                id="weight"
                placeholder="Ej. 1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                disabled={isPending}
                className="w-full rounded-2xl border border-white/10 bg-[#07040d]/60 px-5 py-3.5 text-sm font-semibold tracking-wide text-white placeholder-white/20 outline-none transition-all focus:border-[#8c52ff]/60 focus:bg-[#07040d]/90 focus:ring-1 focus:ring-[#8c52ff]/50"
              />
            </div>
          </div>

          {/* Is Loss Toggle Field */}
          <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-[#07040d]/30 px-5 py-3.5">
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                ¿Es Pérdida / Sin Premio?
              </span>
              <span className="text-[10px] text-white/35">
                Indica si este resultado representa "siga participando"
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsLoss(!isLoss)}
              disabled={isPending}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none ${
                isLoss ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "bg-white/10"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  isLoss ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Active Toggle Field */}
          <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-[#07040d]/30 px-5 py-3.5">
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                Estado Activo
              </span>
              <span className="text-[10px] text-white/35">
                Determina si el premio está activo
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
                className="flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs font-medium text-emerald-400"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span>{formSuccess}</span>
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
                <span>{editingId !== null ? "GUARDANDO..." : "CREANDO PREMIO..."}</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" />
                <span>{editingId !== null ? "GUARDAR CAMBIOS" : "REGISTRAR PREMIO"}</span>
              </>
            )}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
