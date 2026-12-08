import { useEffect, useState, useTransition } from "react";
import { ArrowLeft, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePublicGames } from "@/hooks/game/usePublicGames";
import { useGameStore } from "@/store/useGameStore";
import { createGameSessionAction } from "@/actions/game_sessions.actions";
import PlanCarousel from "./PlanCarousel";
import PurchaseModal from "./PurchaseModal";

export default function PlanSelection() {
  const router = useRouter();
  const { plans, isLoading } = usePublicGames();
  const selectedGame        = useGameStore((s) => s.selectedGame);
  const selectedCategory    = useGameStore((s) => s.selectedCategory);
  const selectedSubcategory = useGameStore((s) => s.selectedSubcategory);
  const deselectCategory    = useGameStore((s) => s.deselectCategory);
  const deselectSubcategory = useGameStore((s) => s.deselectSubcategory);
  const setActiveSession    = useGameStore((s) => s.setActiveSession);

  const [purchasedPlan, setPurchasedPlan] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  // Check if the current category has subcategories (to handle back navigation)
  const categoryHasSubcategories =
    selectedGame &&
    selectedCategory &&
    plans.some(
      (p: any) =>
        p.gameId === selectedGame.id &&
        p.categoryId === selectedCategory.id &&
        p.active &&
        p.subcategory?.active
    );

  // Guard: redirect if state is missing
  useEffect(() => {
    if (!isLoading) {
      if (!selectedGame) {
        router.replace("/game");
      } else if (!selectedCategory) {
        router.replace("/game/category");
      } else if (categoryHasSubcategories && !selectedSubcategory) {
        // Category has subcategories but none is selected — go pick one
        router.replace("/game/subcategory");
      }
    }
  }, [isLoading, selectedGame, selectedCategory, selectedSubcategory, categoryHasSubcategories, router]);

  if (isLoading || !selectedGame || !selectedCategory) {
    return (
      <div className="relative min-h-[75vh] w-full flex flex-col items-center justify-center">
        <RotateCw className="h-10 w-10 animate-spin text-[#ff74c3]" />
      </div>
    );
  }

  // Filter plans: if subcategory is selected → include it; otherwise → only plans WITHOUT subcategory
  const filteredPlans = plans.filter((p: any) => {
    if (!p.active) return false;
    if (p.gameId !== selectedGame.id) return false;
    if (p.categoryId !== selectedCategory.id) return false;
    if (selectedSubcategory && selectedSubcategory.id !== -1) {
      return p.subcategoryId === selectedSubcategory.id;
    }
    // Plans without a subcategory
    return !p.subcategoryId;
  });

  const handleBack = () => {
    if (categoryHasSubcategories) {
      // Go back to subcategory step, clear subcategory selection
      deselectSubcategory();
      router.push("/game/subcategory");
    } else {
      // Go back to category step, clear category selection
      deselectCategory();
      router.push("/game/category");
    }
  };

  const handleConfirmPurchase = () => {
    if (!purchasedPlan) return;
    startTransition(async () => {
      try {
        const subId = selectedSubcategory && selectedSubcategory.id !== -1 ? selectedSubcategory.id : null;
        const res = await createGameSessionAction({
          plan_id: purchasedPlan.id,
          spins_total: purchasedPlan.spinsCount,
          spins_remaining: purchasedPlan.spinsCount,
          status: "ACTIVE",
          user_id: 1, // Mock user ID
          subcategory_id: subId,
        });

        if (res.success && res.data) {
          // Set active session in Zustand store
          setActiveSession(res.data);
          setPurchasedPlan(null);
          // Redirect to roulette page
          router.push("/game/lucky-spin");
        } else {
          alert(res.error || "Ocurrió un error al crear la sesión de juego");
        }
      } catch (err: any) {
        console.error(err);
        alert(err.message || "Error al conectar con el servidor");
      }
    });
  };

  return (
    <div className="relative min-h-[75vh] w-full px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center select-none overflow-x-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#8c52ff]/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center">
        {/* Back button */}
        <div className="w-full flex justify-start mb-6 z-10">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/60 transition-all hover:bg-white/[0.08] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            {categoryHasSubcategories ? "Volver a Subcategorías" : "Volver a Categorías"}
          </button>
        </div>

        {/* Header */}
        <div className="relative z-10 w-full flex flex-col items-center text-center mb-10">
          {/* Breadcrumb tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8c52ff]/30 bg-[#8c52ff]/10 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ff74c3]">
              {selectedGame.name}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff74c3]/20 bg-[#ff74c3]/5 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white/70">
              {selectedCategory.name}
            </span>
            {selectedSubcategory && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
                {selectedSubcategory.name}
              </span>
            )}
          </div>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent uppercase">
            Planes de Spins
          </h1>
          <p className="mt-4 max-w-lg text-sm text-white/50 leading-relaxed font-medium">
            Selecciona el plan que prefieras. Desliza o haz clic en las tarjetas laterales para navegar.
          </p>
        </div>

        {/* Plans carousel or empty state */}
        <div className="w-full relative z-10 flex flex-col items-center justify-center">
          {filteredPlans.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-center text-white/30 max-w-sm mx-auto">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.03] border border-white/5 text-2xl">🎫</div>
              <p className="text-sm font-bold tracking-wide text-white/40">Sin planes activos</p>
              <p className="text-xs text-white/20 mt-1">No hay planes configurados para esta selección.</p>
            </div>
          ) : (
            <PlanCarousel plans={filteredPlans} onBuy={setPurchasedPlan} />
          )}
        </div>
      </div>

      {/* Purchase confirmation modal */}
      <PurchaseModal
        plan={purchasedPlan}
        gameName={selectedGame.name}
        isPending={isPending}
        onClose={() => setPurchasedPlan(null)}
        onConfirm={handleConfirmPurchase}
      />
    </div>
  );
}
