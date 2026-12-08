"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/useGameStore";

export const usePrizesHistoryManager = () => {
  const router = useRouter();
  const setActiveSession = useGameStore((s) => s.setActiveSession);
  const [expandedSessionId, setExpandedSessionId] = useState<number | null>(null);

  // Fetch all sessions (history)
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["gameSessionsHistory"],
    queryFn: async () => {
      const response = await fetch("/api/game-sessions/history");
      const res = await response.json();
      return res.success && res.data ? res.data : [];
    },
  });

  const toggleSession = (id: number) => {
    setExpandedSessionId((current) => (current === id ? null : id));
  };

  const handleResumePlay = (session: any) => {
    setActiveSession(session);
    router.push("/game/lucky-spin");
  };

  const navigateToGames = () => {
    router.push("/game");
  };

  return {
    state: {
      sessions,
      isLoading,
      expandedSessionId,
    },
    actions: {
      toggleSession,
      handleResumePlay,
      navigateToGames,
    },
  };
};

export default usePrizesHistoryManager;
