"use client";

import { motion, Variants } from "framer-motion";
import { Ticket } from "lucide-react";

export const coverFlowVariants: Variants = {
  left:   { x: "-45%", scale: 0.8, opacity: 1, zIndex: 1, filter: "blur(1.5px)", pointerEvents: "auto" },
  center: { x: "0%",   scale: 1,   opacity: 1, zIndex: 3, filter: "blur(0px)",   pointerEvents: "auto" },
  right:  { x: "45%",  scale: 0.8, opacity: 1, zIndex: 1, filter: "blur(1.5px)", pointerEvents: "auto" },
  hidden: { x: "0%",   scale: 0.5, opacity: 0, zIndex: -1, filter: "blur(4px)",  pointerEvents: "none" },
};

interface PlanCardProps {
  plan: any;
  position: "left" | "center" | "right" | "hidden";
  onShiftLeft: () => void;
  onShiftRight: () => void;
  onBuy: (plan: any) => void;
  onDragEnd: (offsetX: number, velocityX: number) => void;
}

export default function PlanCard({
  plan,
  position,
  onShiftLeft,
  onShiftRight,
  onBuy,
  onDragEnd,
}: PlanCardProps) {
  const isCenter = position === "center";
  const isLeft   = position === "left";
  const isRight  = position === "right";

  return (
    <motion.div
      variants={coverFlowVariants}
      animate={position}
      initial="hidden"
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      onClick={() => {
        if (isLeft)  onShiftLeft();
        if (isRight) onShiftRight();
      }}
      drag={isCenter ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={(_, { offset, velocity }) => onDragEnd(offset.x, velocity.x)}
      className={`absolute w-full max-w-sm h-full transition-all duration-300 ${
        isCenter ? "cursor-default" : "cursor-pointer hover:scale-[0.82] hover:brightness-110"
      }`}
    >
      {/* Glow backing */}
      <div
        className={`absolute -inset-0.5 rounded-[30px] bg-gradient-to-r from-[#8c52ff]/30 to-[#ff74c3]/30 blur-lg transition-opacity duration-300 ${
          isCenter ? "opacity-90" : "opacity-30"
        }`}
      />

      {/* Card body */}
      <div
        className={`relative overflow-hidden rounded-[26px] border p-6 sm:p-7 flex flex-col justify-between h-full transition-colors duration-300 ${
          isCenter ? "border-white/15 bg-[#170e2a]" : "border-white/5 bg-[#0f091c]"
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8c52ff]/10 border border-[#8c52ff]/20 text-2xl">
              🌀
            </div>
            <span className="rounded-full bg-[#8c52ff]/10 border border-[#8c52ff]/20 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#ff74c3]">
              {plan.spinsCount} {plan.spinsCount === 1 ? "Giro" : "Giros"}
            </span>
          </div>

          <h3 className="text-2xl font-black uppercase text-white tracking-wide truncate">
            {plan.name}
          </h3>

          <p className="mt-4 text-3xl font-black tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            ${Number(plan.price).toFixed(2)}
          </p>
        </div>

        <div className="border-t border-white/5 pt-4">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (isCenter) onBuy(plan);
            }}
            className={`w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] py-3 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#8c52ff]/20 hover:shadow-lg hover:shadow-[#ff74c3]/35 hover:scale-[1.03] transition-all cursor-pointer ${
              isCenter ? "" : "pointer-events-none opacity-40"
            }`}
          >
            <Ticket className="h-4 w-4" />
            Adquirir Giros
          </button>
        </div>
      </div>
    </motion.div>
  );
}
