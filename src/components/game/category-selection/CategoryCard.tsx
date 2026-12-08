"use client";

import { motion } from "framer-motion";

interface CategoryCardProps {
  category: any;
  index: number;
  onSelect: (category: any) => void;
}

export default function CategoryCard({ category, index, onSelect }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative"
    >
      {/* Card glow backing */}
      <div className="absolute -inset-0.5 rounded-[24px] bg-gradient-to-r from-[#8c52ff]/20 to-[#ff74c3]/20 opacity-0 blur-md transition-all duration-300 group-hover:opacity-100" />

      {/* Card body */}
      <div
        onClick={() => onSelect(category)}
        className="relative block overflow-hidden rounded-[22px] border border-white/5 bg-[#0f091c] p-6 transition-all duration-300 group-hover:border-white/15 group-hover:bg-[#170e2a] h-full cursor-pointer"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff74c3]/10 border border-[#ff74c3]/20 text-lg group-hover:scale-110 transition-transform">
            📁
          </div>
          <span className="text-[10px] text-[#ff74c3] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
            Ingresar &rarr;
          </span>
        </div>

        <div>
          <h3 className="text-lg font-black uppercase text-white tracking-wide group-hover:text-[#ff74c3] transition-colors truncate">
            {category.name}
          </h3>
          <p className="text-[10px] font-mono tracking-wider text-white/30 uppercase mt-1 truncate">
            {category.slug}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
