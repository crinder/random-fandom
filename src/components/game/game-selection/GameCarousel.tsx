"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GameCard from "./GameCard";

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

interface GameCarouselProps {
  games: any[];
  onSelect: (game: any) => void;
}

export default function GameCarousel({ games, onSelect }: GameCarouselProps) {
  const [[page], setPage] = useState([0, 0]);

  const activeIndex =
    games.length > 0 ? ((page % games.length) + games.length) % games.length : 0;

  const paginate = (dir: number) => setPage([page + dir, dir]);

  const handleDotClick = (index: number) => {
    const diff = index - activeIndex;
    if (diff !== 0) paginate(diff);
  };

  const getPosition = (idx: number): "left" | "center" | "right" | "hidden" => {
    if (games.length === 1) return idx === activeIndex ? "center" : "hidden";
    if (games.length === 2) {
      if (idx === activeIndex) return "center";
      return idx === (activeIndex + 1) % 2 ? "right" : "left";
    }
    if (idx === activeIndex) return "center";
    if (idx === ((activeIndex - 1 + games.length) % games.length)) return "left";
    if (idx === ((activeIndex + 1) % games.length)) return "right";
    return "hidden";
  };

  const handleDragEnd = (offsetX: number, velocityX: number) => {
    const swipe = swipePower(offsetX, velocityX);
    if (swipe < -swipeConfidenceThreshold) paginate(1);
    else if (swipe > swipeConfidenceThreshold) paginate(-1);
  };

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Track */}
      <div className="relative w-full h-[340px] sm:h-[370px] overflow-visible flex items-center justify-center">
        {games.map((game, idx) => (
          <GameCard
            key={game.id}
            game={game}
            position={getPosition(idx)}
            index={idx}
            total={games.length}
            onShiftLeft={() => paginate(-1)}
            onShiftRight={() => paginate(1)}
            onSelect={onSelect}
            onDragEnd={handleDragEnd}
          />
        ))}
      </div>

      {/* Navigation */}
      {games.length > 1 && (
        <>
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden md:block z-10">
            <button
              onClick={() => paginate(-1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:bg-[#8c52ff]/20 hover:border-[#8c52ff]/40 transition-all cursor-pointer shadow-lg backdrop-blur-md"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          </div>
          <div className="absolute -right-12 top-1/2 -translate-y-1/2 hidden md:block z-10">
            <button
              onClick={() => paginate(1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:bg-[#8c52ff]/20 hover:border-[#8c52ff]/40 transition-all cursor-pointer shadow-lg backdrop-blur-md"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 z-10">
            <button
              onClick={() => paginate(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white md:hidden cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {games.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    index === activeIndex
                      ? "w-6 bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] shadow-[0_0_8px_#8c52ff]"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-white md:hidden cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
