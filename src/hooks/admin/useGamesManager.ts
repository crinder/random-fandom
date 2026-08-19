'use client';

import { useState, useEffect, useTransition } from "react";
import { createGameAction, getGames } from "@/actions/game.actions";
import { CreateGameDto } from "@/types/game.types";

export const useGamesManager = () => {
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form states
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [active, setActive] = useState(true);

  // Fetch games
  const fetchGames = async () => {
    try {
      const res = await getGames();
      if (res.success && res.data) {
        setGames(res.data);
      }
    } catch (err: any) {
      console.error("Error al obtener los juegos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (code.trim().length < 3) {
      setFormError("El código debe tener al menos 3 caracteres");
      return;
    }
    if (name.trim().length < 3) {
      setFormError("El nombre debe tener al menos 3 caracteres");
      return;
    }

    const payload: CreateGameDto = {
      code: code.trim().toUpperCase(),
      name: name.trim(),
      active,
    };

    startTransition(async () => {
      try {
        const result = await createGameAction(payload);
        if (result.success) {
          setFormSuccess(`¡Juego "${payload.name}" registrado correctamente!`);
          setCode("");
          setName("");
          setActive(true);
          // Refresh list
          fetchGames();
        } else {
          setFormError(result.error || "Ocurrió un error inesperado al crear el juego");
        }
      } catch (err: any) {
        setFormError(err.message || "Error de red al intentar registrar el juego");
      }
    });
  };

  return {
    state: {
      games,
      loading,
      formError,
      formSuccess,
      isPending,
      code,
      name,
      active,
    },
    actions: {
      setCode,
      setName,
      setActive,
      setFormError,
      setFormSuccess,
      handleSubmit,
      fetchGames,
    },
  };
};

export default useGamesManager;
