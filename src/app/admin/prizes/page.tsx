"use client";

import React, { Suspense } from "react";
import { usePrizesManager } from "@/hooks/admin/usePrizesManager";
import PrizeForm from "@/components/admin/prizes/PrizeForm";
import PrizeList from "@/components/admin/prizes/PrizeList";
import Link from "next/link";
import { ArrowLeft, RotateCw } from "lucide-react";

function PrizesAdminContent() {
  const { state, actions } = usePrizesManager();

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Back button */}
      <div className="lg:col-span-12">
        <Link
          href="/admin/plans"
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/60 transition-all hover:bg-white/[0.08] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a Planes
        </Link>
      </div>

      {/* Form Section */}
      <div className="lg:col-span-5">
        <PrizeForm state={state} actions={actions} />
      </div>

      {/* List Section */}
      <div className="lg:col-span-7">
        <PrizeList state={state} actions={actions} />
      </div>
    </div>
  );
}

export default function PrizesAdminPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-[50vh] items-center justify-center text-white/30 gap-2">
        <RotateCw className="h-6 w-6 animate-spin text-[#ff74c3]" />
        <span className="text-xs font-bold uppercase tracking-widest">Cargando administrador...</span>
      </div>
    }>
      <PrizesAdminContent />
    </Suspense>
  );
}
