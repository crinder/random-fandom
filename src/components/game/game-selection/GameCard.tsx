"use client";

import { motion, Variants } from "framer-motion";
import { Play } from "lucide-react";

export const coverFlowVariants: Variants = {
  left:   { x: "-45%", scale: 0.8, opacity: 1, zIndex: 1, filter: "blur(1.5px)", pointerEvents: "auto" },
  center: { x: "0%",   scale: 1,   opacity: 1, zIndex: 3, filter: "blur(0px)",   pointerEvents: "auto" },
  right:  { x: "45%",  scale: 0.8, opacity: 1, zIndex: 1, filter: "blur(1.5px)", pointerEvents: "auto" },
  hidden: { x: "0%",   scale: 0.5, opacity: 0, zIndex: -1, filter: "blur(4px)",  pointerEvents: "none" },
};

interface GameCardProps {
  game: any;
  position: "left" | "center" | "right" | "hidden";
  index: number;
  total: number;
  onShiftLeft: () => void;
  onShiftRight: () => void;
  onSelect: (game: any) => void;
  onDragEnd: (offset: number, velocity: number) => void;
}

export default function GameCard({
  game,
  position,
  index,
  total,
  onShiftLeft,
  onShiftRight,
  onSelect,
  onDragEnd,
}: GameCardProps) {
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
        className={`relative overflow-hidden rounded-[28px] border p-6 sm:p-8 flex flex-col gap-6 h-full justify-between transition-colors duration-300 ${
          isCenter ? "border-white/15 bg-[#170e2a]" : "border-white/5 bg-[#0f091c]"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8c52ff]/10 border border-[#8c52ff]/20 text-2xl">
            🎮
          </div>
          <span className="rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,.15)]">
            Sala {index + 1} / {total}
          </span>
        </div>

        <div>
          <h2 className="text-2xl font-black uppercase text-white bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            {game.name}
          </h2>
          <p className="text-[10px] font-mono tracking-wider text-[#ff74c3] font-bold uppercase mt-1.5">
            Código: {game.code}
          </p>
        </div>

        <div className="border-t border-white/5 pt-4 flex items-center justify-between">
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">
            LuckySpin Platform
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (isCenter) onSelect(game);
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#8c52ff]/25 hover:shadow-lg hover:shadow-[#ff74c3]/35 hover:scale-105 transition-all cursor-pointer ${
              isCenter ? "" : "pointer-events-none opacity-40"
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            Jugar Ahora
          </button>
        </div>
      </div>
    </motion.div>
  );
}
