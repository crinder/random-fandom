'use client';

import { useState, useEffect, useTransition } from "react";
import { createGameAction, getGames, updateGameAction, deleteGameAction } from "@/actions/game.actions";
import { CreateGameDto } from "@/types/game.types";

export const useGamesManager = () => {
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form states
  const [editingId, setEditingId] = useState<number | null>(null);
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

  const startEdit = (game: any) => {
    setEditingId(game.id);
    setCode(game.code);
    setName(game.name);
    setActive(game.active);
    setFormError(null);
    setFormSuccess(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setCode("");
    setName("");
    setActive(true);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleDelete = (id: number) => {
    if (!confirm("¿Estás seguro de que deseas eliminar este juego?")) return;
    startTransition(async () => {
      try {
        const result = await deleteGameAction(id);
        if (result.success) {
          setFormSuccess("Juego eliminado correctamente");
          fetchGames();
        } else {
          setFormError(result.error || "Ocurrió un error al intentar eliminar el juego");
        }
      } catch (err: any) {
        setFormError(err.message || "Error al intentar eliminar el juego");
      }
    });
  };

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
        const result = editingId !== null
          ? await updateGameAction(editingId, payload)
          : await createGameAction(payload);

        if (result.success) {
          setFormSuccess(editingId !== null
            ? `¡Juego "${payload.name}" actualizado correctamente!`
            : `¡Juego "${payload.name}" registrado correctamente!`
          );
          cancelEdit();
          // Refresh list
          fetchGames();
        } else {
          setFormError(result.error || "Ocurrió un error inesperado al guardar el juego");
        }
      } catch (err: any) {
        setFormError(err.message || "Error de red al intentar guardar el juego");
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
      editingId,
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
      startEdit,
      cancelEdit,
      handleDelete,
    },
  };
};

export default useGamesManager;
