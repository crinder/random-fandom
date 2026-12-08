"use client";

import { useState, useEffect, useMemo, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useGameStore } from "@/store/useGameStore";
import { getPlansAction } from "@/actions/plans.actions";

export const useLuckySpinManager = () => {
  const router = useRouter();
  const activeSession = useGameStore((s) => s.activeSession);
  const setActiveSession = useGameStore((s) => s.setActiveSession);
  const selectedGame = useGameStore((s) => s.selectedGame);

  const [isSpinning, setIsSpinning] = useState(false);
  const [prizeWon, setPrizeWon] = useState<any | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [rotation, setRotation] = useState(-120);
  const [transitionDuration, setTransitionDuration] = useState(3);
  const [transitionEase, setTransitionEase] = useState<any>([0.12, 0.75, 0.2, 1]);
  const [isPending, startTransition] = useTransition();
  const [showPrizesHistoryModal, setShowPrizesHistoryModal] = useState(false);

  // Guard: redirect if session is missing
  useEffect(() => {
    if (!activeSession) {
      router.replace("/game");
    }
  }, [activeSession, router]);

  // Fetch plan and its prizes
  const { data: plan, isLoading: isPlanLoading } = useQuery({
    queryKey: ["activePlan", activeSession?.planId],
    queryFn: async () => {
      if (!activeSession) return null;
      const res = await getPlansAction();
      if (res.success && res.data) {
        return res.data.find((p: any) => p.id === activeSession.planId);
      }
      return null;
    },
    enabled: !!activeSession,
  });

  // Fetch won prizes for this session
  const { data: wonPrizes = [], isLoading: isWonPrizesLoading, refetch: refetchWonPrizes } = useQuery({
    queryKey: ["sessionPrizes", activeSession?.id],
    queryFn: async () => {
      if (!activeSession) return [];
      const response = await fetch(`/api/game-sessions/prizes?sessionId=${activeSession.id}`);
      const res = await response.json();
      return res.success && res.data ? res.data : [];
    },
    enabled: !!activeSession,
  });

  const PRIZES = useMemo(() => {
    return plan?.prizes || [];
  }, [plan]);

  // Alternate colors for prizes
  const prizesWithColors = useMemo(() => {
    return PRIZES.map((prize: any, idx: number) => ({
      ...prize,
      color: idx % 2 === 0 ? "#8c52ff" : "#ff74c3",
      subtitle: prize.isLoss ? "Siga participando" : "Premio especial",
    }));
  }, [PRIZES]);

  const DISPLAY_ITEMS = useMemo(() => {
    if (prizesWithColors.length === 0) return [];
    let items = [...prizesWithColors];
    while (items.length < 24) {
      items = [...items, ...prizesWithColors];
    }
    return items;
  }, [prizesWithColors]);

  const selectedPrize = useMemo(() => {
    if (prizesWithColors.length === 0) return null;
    return prizesWithColors[selectedIndex % prizesWithColors.length];
  }, [selectedIndex, prizesWithColors]);

  const spinsLeft = activeSession?.spinsRemaining ?? 0;

  const spin = () => {
    if (isSpinning || spinsLeft <= 0 || !activeSession) return;

    setIsSpinning(true);
    setShowModal(false);

    // Start pre-spin immediately using a constant linear ease so it keeps moving while the server responds
    const preSpinLoops = 20; 
    const preSpinRotation = rotation + prizesWithColors.length * 90 * preSpinLoops;
    setTransitionEase("linear");
    setTransitionDuration(15); 
    setRotation(preSpinRotation);

    startTransition(async () => {
      try {
        // Fetch play endpoint for SPIN game
        const response = await fetch("/api/game-sessions/spin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: activeSession.id }),
        });
        const res = await response.json();

        if (res.success && res.data) {
          const { wonPrize, session: updatedSession } = res.data;

          const winnerIndex = prizesWithColors.findIndex((p: any) => p.id === wonPrize.id);
          const indexToUse = winnerIndex !== -1 ? winnerIndex : 0;

          // Override animation to decelerate smoothly to the winning item over 3 seconds
          const randomLoops = Math.floor(Math.random() * 3) + 4; // 4 to 6 loops
          const targetIndex = prizesWithColors.length * randomLoops + indexToUse;
          const newRotation = targetIndex * 90 - 120;

          setTransitionEase([0.12, 0.75, 0.2, 1]);
          setTransitionDuration(3);
          setRotation(newRotation);

          window.setTimeout(() => {
            setSelectedIndex(indexToUse);
            setPrizeWon(prizesWithColors[indexToUse]);
            setIsSpinning(false);
            setShowModal(true);

            // Settle and snap back to base position offset by -120px to allow endless spins
            window.setTimeout(() => {
              setTransitionDuration(0);
              setRotation(indexToUse * 90 - 120);
            }, 50);

            // Update local session
            setActiveSession(updatedSession);
            // Refetch won prizes list history
            refetchWonPrizes();
          }, 3000);
        } else {
          alert(res.error || "Ocurrió un error al girar la ruleta");
          // Reset wheel position
          setTransitionEase([0.12, 0.75, 0.2, 1]);
          setTransitionDuration(0.5);
          setRotation(selectedIndex * 90 - 120);
          setIsSpinning(false);
        }
      } catch (err: any) {
        console.error(err);
        alert(err.message || "Error al conectar con el servidor");
        // Reset wheel position
        setTransitionEase([0.12, 0.75, 0.2, 1]);
        setTransitionDuration(0.5);
        setRotation(selectedIndex * 90 - 120);
        setIsSpinning(false);
      }
    });
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const claimPrize = () => {
    setShowModal(false);
  };

  const goBack = () => {
    router.push("/game/plan");
  };

  return {
    state: {
      activeSession,
      selectedGame,
      isSpinning,
      prizeWon,
      showModal,
      selectedIndex,
      rotation,
      transitionDuration,
      transitionEase,
      isPending,
      isPlanLoading,
      plan,
      prizesWithColors,
      DISPLAY_ITEMS,
      selectedPrize,
      spinsLeft,
      wonPrizes,
      isWonPrizesLoading,
      showPrizesHistoryModal,
    },
    actions: {
      spin,
      closeModal,
      claimPrize,
      goBack,
      openPrizesHistory: () => setShowPrizesHistoryModal(true),
      closePrizesHistory: () => setShowPrizesHistoryModal(false),
    }
  };
};

export default useLuckySpinManager;
