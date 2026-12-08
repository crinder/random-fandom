import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, RotateCw } from "lucide-react";

interface PurchaseModalProps {
  plan: any;
  gameName: string;
  isPending: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function PurchaseModal({ plan, gameName, isPending, onClose, onConfirm }: PurchaseModalProps) {
  return (
    <AnimatePresence>
      {plan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-[#170e28] p-8 text-center shadow-2xl"
          >
            {/* Backing glows */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-36 w-36 rounded-full bg-[#8c52ff]/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-[#ff74c3]/10 blur-2xl" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/25 mb-6 shadow-[0_0_15px_rgba(16,185,129,.2)]">
                <CheckCircle2 className="h-8 w-8 text-emerald-400 animate-bounce" />
              </div>

              <h3 className="text-2xl font-black uppercase text-white tracking-wide">
                ¡Giros Adquiridos!
              </h3>

              <p className="mt-2 text-sm text-white/50 font-medium">
                Has comprado el plan{" "}
                <strong className="text-white">{plan.name}</strong> en la sala{" "}
                <strong className="text-white">{gameName}</strong>.
              </p>

              <div className="mt-6 w-full rounded-2xl bg-white/[0.02] border border-white/5 p-4 space-y-2.5 text-xs text-left">
                <div className="flex justify-between">
                  <span className="text-white/40">Total de Giros:</span>
                  <span className="font-bold text-[#ff74c3]">{plan.spinsCount} giros</span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-2.5">
                  <span className="text-white/40">Total Pagado:</span>
                  <span className="font-bold text-white">${Number(plan.price).toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 flex w-full gap-3">
                <button
                  onClick={onClose}
                  disabled={isPending}
                  className="w-1/3 rounded-xl border border-white/10 bg-white/[0.03] py-3 text-xs font-bold uppercase tracking-widest text-white/60 transition-all hover:bg-white/[0.08] hover:text-white cursor-pointer disabled:opacity-45"
                >
                  Cancelar
                </button>
                <button
                  onClick={onConfirm}
                  disabled={isPending}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] py-3 text-xs font-black uppercase tracking-widest text-white shadow-md shadow-[#8c52ff]/20 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-45"
                >
                  {isPending ? (
                    <>
                      <RotateCw className="h-4 w-4 animate-spin" />
                      Cargando...
                    </>
                  ) : (
                    "Girar Ruleta"
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
