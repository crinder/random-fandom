"use client";

import React, { Suspense } from "react";
import LuckySpin from "@/components/game/lucky-spin/LuckySpin";
import { RotateCw } from "lucide-react";

export default function LuckySpinPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#090612] text-white/30 gap-2">
          <RotateCw className="h-6 w-6 animate-spin text-[#ff74c3]" />
          <span className="text-xs font-bold uppercase tracking-widest">Cargando juego...</span>
        </div>
      }
    >
      <LuckySpin />
    </Suspense>
  );
}
