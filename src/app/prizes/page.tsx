"use client";

import React, { Suspense } from "react";
import PrizesHistory from "@/components/prizes/PrizesHistory";
import { RotateCw } from "lucide-react";

export default function PrizesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0b0614] text-white">
          <RotateCw className="h-10 w-10 animate-spin text-[#ff74c3] mb-4" />
          <p className="text-xs font-bold uppercase tracking-widest text-white/40">
            Cargando historial...
          </p>
        </div>
      }
    >
      <PrizesHistory />
    </Suspense>
  );
}
