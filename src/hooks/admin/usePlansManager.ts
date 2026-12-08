'use client';

import { useState, useEffect, useTransition } from "react";
import { createPlansAction, getPlansAction, updatePlansAction, deletePlansAction } from "@/actions/plans.actions";
import { getGames } from "@/actions/game.actions";
import { getCategoriesAction } from "@/actions/categories.actions";
import { getSubCategoriesAction } from "@/actions/subcategories.actions";
import { CreatePlansDto } from "@/types/plans.types";

export const usePlansManager = () => {
  const [plans, setPlans] = useState<any[]>([]);
  const [games, setGames] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [gameId, setGameId] = useState<string>("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [subcategoryId, setSubcategoryId] = useState<string>("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [spinsCount, setSpinsCount] = useState("1");
  const [active, setActive] = useState(true);

  // Fetch plans
  const fetchPlans = async () => {
    try {
      const res = await getPlansAction();
      if (res.success && res.data) {
        setPlans(res.data);
      }
    } catch (err: any) {
      console.error("Error al obtener los planes:", err);
    }
  };

  // Fetch active games
  const fetchGames = async () => {
    try {
      const res = await getGames();
      if (res.success && res.data) {
        setGames(res.data.filter((game: any) => game.active));
      }
    } catch (err: any) {
      console.error("Error al obtener los juegos:", err);
    }
  };

  // Fetch active categories
  const fetchCategories = async () => {
    try {
      const res = await getCategoriesAction();
      if (res.success && res.data) {
        setCategories(res.data.filter((cat: any) => cat.active));
      }
    } catch (err: any) {
      console.error("Error al obtener las categorías:", err);
    }
  };

  // Fetch active subcategories
  const fetchSubCategories = async () => {
    try {
      const res = await getSubCategoriesAction();
      if (res.success && res.data) {
        setSubcategories(res.data.filter((sub: any) => sub.active));
      }
    } catch (err: any) {
      console.error("Error al obtener las subcategorías:", err);
    }
  };

  const loadData = async () => {
    setLoading(true);
    await Promise.all([fetchPlans(), fetchGames(), fetchCategories(), fetchSubCategories()]);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const startEdit = (plan: any) => {
    setEditingId(plan.id);
    setGameId(String(plan.gameId));
    setCategoryId(String(plan.categoryId));
    setSubcategoryId(plan.subcategoryId ? String(plan.subcategoryId) : "");
    setName(plan.name);
    setPrice(String(plan.price));
    setSpinsCount(String(plan.spinsCount));
    setActive(plan.active);
    setFormError(null);
    setFormSuccess(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setGameId("");
    setCategoryId("");
    setSubcategoryId("");
    setName("");
    setPrice("");
    setSpinsCount("1");
    setActive(true);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleDelete = (id: number) => {
    if (!confirm("¿Estás seguro de que deseas eliminar este plan?")) return;
    startTransition(async () => {
      try {
        const result = await deletePlansAction(id);
        if (result.success) {
          setFormSuccess("Plan eliminado correctamente");
          fetchPlans();
        } else {
          setFormError(result.error || "Ocurrió un error al intentar eliminar el plan");
        }
      } catch (err: any) {
        setFormError(err.message || "Error al intentar eliminar el plan");
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!gameId) {
      setFormError("Debes seleccionar un juego");
      return;
    }
    if (!categoryId) {
      setFormError("Debes seleccionar una categoría");
      return;
    }
    if (name.trim().length < 3) {
      setFormError("El nombre debe tener al menos 3 caracteres");
      return;
    }
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      setFormError("El precio debe ser un número válido mayor o igual a 0");
      return;
    }
    const parsedSpins = parseInt(spinsCount, 10);
    if (isNaN(parsedSpins) || parsedSpins < 1) {
      setFormError("El número de giros debe ser un entero mayor o igual a 1");
      return;
    }

    const payload: CreatePlansDto = {
      game_id: Number(gameId),
      category_id: Number(categoryId),
      subcategory_id: subcategoryId ? Number(subcategoryId) : null,
      name: name.trim(),
      price: parsedPrice,
      spins_count: parsedSpins,
      active,
    };

    startTransition(async () => {
      try {
        const result = editingId !== null
          ? await updatePlansAction(editingId, payload)
          : await createPlansAction(payload);

        if (result.success) {
          setFormSuccess(editingId !== null
            ? `¡Plan "${payload.name}" actualizado correctamente!`
            : `¡Plan "${payload.name}" registrado correctamente!`
          );
          cancelEdit();
          // Refresh list
          fetchPlans();
        } else {
          setFormError(result.error || "Ocurrió un error inesperado al guardar el plan");
        }
      } catch (err: any) {
        setFormError(err.message || "Error de red al intentar guardar el plan");
      }
    });
  };

  const filteredPlans = plans.filter((plan) => {
    const matchesGame = gameId ? plan.gameId === Number(gameId) : true;
    const matchesCategory = categoryId ? plan.categoryId === Number(categoryId) : true;
    return matchesGame && matchesCategory;
  });

  return {
    state: {
      plans: filteredPlans,
      games,
      categories,
      subcategories,
      loading,
      formError,
      formSuccess,
      isPending,
      editingId,
      gameId,
      categoryId,
      subcategoryId,
      name,
      price,
      spinsCount,
      active,
    },
    actions: {
      setGameId,
      setCategoryId,
      setSubcategoryId,
      setName,
      setPrice,
      setSpinsCount,
      setActive,
      setFormError,
      setFormSuccess,
      handleSubmit,
      loadData,
      startEdit,
      cancelEdit,
      handleDelete,
    },
  };
};

export default usePlansManager;
