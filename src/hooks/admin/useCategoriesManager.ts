'use client';

import { useState, useEffect, useTransition } from "react";
import { createCategoryAction, getCategoriesAction, updateCategoryAction, deleteCategoryAction } from "@/actions/categories.actions";
import { CreateCategoriesDto } from "@/types/categories.types";

export const useCategoriesManager = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [active, setActive] = useState(true);

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await getCategoriesAction();
      if (res.success && res.data) {
        setCategories(res.data);
      }
    } catch (err: any) {
      console.error("Error al obtener las categorías:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const startEdit = (cat: any) => {
    setEditingId(cat.id);
    setName(cat.name);
    setSlug(cat.slug || "");
    setActive(cat.active);
    setFormError(null);
    setFormSuccess(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setName("");
    setSlug("");
    setActive(true);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleDelete = (id: number) => {
    if (!confirm("¿Estás seguro de que deseas eliminar esta categoría?")) return;
    startTransition(async () => {
      try {
        const result = await deleteCategoryAction(id);
        if (result.success) {
          setFormSuccess("Categoría eliminada correctamente");
          fetchCategories();
        } else {
          setFormError(result.error || "Ocurrió un error al intentar eliminar la categoría");
        }
      } catch (err: any) {
        setFormError(err.message || "Error al intentar eliminar la categoría");
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (name.trim().length < 3) {
      setFormError("El nombre debe tener al menos 3 caracteres");
      return;
    }

    const payload: CreateCategoriesDto = {
      name: name.trim(),
      slug: slug.trim() ? slug.trim().toLowerCase() : undefined,
      active,
    };

    startTransition(async () => {
      try {
        const result = editingId !== null
          ? await updateCategoryAction(editingId, payload)
          : await createCategoryAction(payload);

        if (result.success) {
          setFormSuccess(editingId !== null
            ? `¡Categoría "${payload.name}" actualizada correctamente!`
            : `¡Categoría "${payload.name}" registrado correctamente!`
          );
          cancelEdit();
          // Refresh list
          fetchCategories();
        } else {
          setFormError(result.error || "Ocurrió un error inesperado al guardar la categoría");
        }
      } catch (err: any) {
        setFormError(err.message || "Error de red al intentar guardar la categoría");
      }
    });
  };

  return {
    state: {
      categories,
      loading,
      formError,
      formSuccess,
      isPending,
      editingId,
      name,
      slug,
      active,
    },
    actions: {
      setName,
      setSlug,
      setActive,
      setFormError,
      setFormSuccess,
      handleSubmit,
      fetchCategories,
      startEdit,
      cancelEdit,
      handleDelete,
    },
  };
};

export default useCategoriesManager;
