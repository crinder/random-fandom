"use client";

import { useQuery } from "@tanstack/react-query";
import { getGames } from "@/actions/game.actions";
import { getPlansAction } from "@/actions/plans.actions";

export const usePublicGames = () => {
  const {
    data: games = [],
    isLoading: isGamesLoading,
    error: gamesError,
    refetch: refetchGames,
  } = useQuery({
    queryKey: ["publicGames"],
    queryFn: async () => {
      const res = await getGames();
      if (res.success && res.data) {
        return res.data.filter((g: any) => g.active);
      }
      throw new Error(res.error || "Error al obtener los juegos.");
    },
  });

  const {
    data: plans = [],
    isLoading: isPlansLoading,
    error: plansError,
    refetch: refetchPlans,
  } = useQuery({
    queryKey: ["publicPlans"],
    queryFn: async () => {
      const res = await getPlansAction();
      if (res.success && res.data) {
        return res.data.filter(
          (p: any) =>
            p.active &&
            p.prizes &&
            p.prizes.some((prize: any) => prize.active)
        );
      }
      throw new Error(res.error || "Error al obtener los planes.");
    },
  });

  return {
    games,
    plans,
    isLoading: isGamesLoading || isPlansLoading,
    error: gamesError
      ? (gamesError as Error).message
      : plansError
      ? (plansError as Error).message
      : null,
    refetchGames,
    refetchPlans,
  };
};

export default usePublicGames;
