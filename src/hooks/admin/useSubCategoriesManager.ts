'use client';

import { useState, useEffect, useTransition } from "react";
import { createSubCategoryAction, getSubCategoriesAction } from "@/actions/subcategories.actions";
import { getCategoriesAction } from "@/actions/categories.actions";
import { CreateSubCategoriesDto } from "@/types/subcategories.types";

export const useSubCategoriesManager = () => {
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form states
  const [categoryId, setCategoryId] = useState<string>("");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [active, setActive] = useState(true);

  // Fetch subcategories
  const fetchSubCategories = async () => {
    try {
      const res = await getSubCategoriesAction();
      if (res.success && res.data) {
        setSubcategories(res.data);
      }
    } catch (err: any) {
      console.error("Error al obtener las subcategorías:", err);
    }
  };

  // Fetch categories to populate the dropdown selection
  const fetchCategories = async () => {
    try {
      const res = await getCategoriesAction();
      if (res.success && res.data) {
        // Filter to display only active categories in the select dropdown
        setCategories(res.data.filter((cat: any) => cat.active));
      }
    } catch (err: any) {
      console.error("Error al obtener las categorías:", err);
    }
  };

  const loadData = async () => {
    setLoading(true);
    await Promise.all([fetchSubCategories(), fetchCategories()]);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!categoryId) {
      setFormError("Debes seleccionar una categoría");
      return;
    }
    if (name.trim().length < 3) {
      setFormError("El nombre debe tener al menos 3 caracteres");
      return;
    }

    const payload: CreateSubCategoriesDto = {
      categoryId: Number(categoryId),
      name: name.trim(),
      slug: slug.trim() ? slug.trim().toLowerCase() : undefined,
      active,
    };

    startTransition(async () => {
      try {
        const result = await createSubCategoryAction(payload);
        if (result.success) {
          setFormSuccess(`¡Subcategoría "${payload.name}" registrada correctamente!`);
          setName("");
          setSlug("");
          setCategoryId("");
          setActive(true);
          // Refresh list
          fetchSubCategories();
        } else {
          setFormError(result.error || "Ocurrió un error inesperado al crear la subcategoría");
        }
      } catch (err: any) {
        setFormError(err.message || "Error de red al intentar registrar la subcategoría");
      }
    });
  };

  const filteredSubcategories = categoryId
    ? subcategories.filter((sub) => sub.categoryId === Number(categoryId))
    : subcategories;

  return {
    state: {
      subcategories: filteredSubcategories,
      categories,
      loading,
      formError,
      formSuccess,
      isPending,
      categoryId,
      name,
      slug,
      active,
    },
    actions: {
      setCategoryId,
      setName,
      setSlug,
      setActive,
      setFormError,
      setFormSuccess,
      handleSubmit,
      loadData,
    },
  };
};

export default useSubCategoriesManager;
