'use client';

import { useState, useEffect, useTransition } from "react";
import { createCategoryAction, getCategoriesAction } from "@/actions/categories.actions";
import { CreateCategoriesDto } from "@/types/categories.types";

export const useCategoriesManager = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form states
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
        const result = await createCategoryAction(payload);
        if (result.success) {
          setFormSuccess(`¡Categoría "${payload.name}" registrada correctamente!`);
          setName("");
          setSlug("");
          setActive(true);
          // Refresh list
          fetchCategories();
        } else {
          setFormError(result.error || "Ocurrió un error inesperado al crear la categoría");
        }
      } catch (err: any) {
        setFormError(err.message || "Error de red al intentar registrar la categoría");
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
    },
  };
};

export default useCategoriesManager;
