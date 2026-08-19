'use client';

import { useState, useEffect, useTransition } from "react";
import { createSubCategoryAction, getSubCategoriesAction, updateSubCategoryAction, deleteSubCategoryAction } from "@/actions/subcategories.actions";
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
  const [editingId, setEditingId] = useState<number | null>(null);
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

  const startEdit = (sub: any) => {
    setEditingId(sub.id);
    setCategoryId(String(sub.categoryId));
    setName(sub.name);
    setSlug(sub.slug || "");
    setActive(sub.active);
    setFormError(null);
    setFormSuccess(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setCategoryId("");
    setName("");
    setSlug("");
    setActive(true);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleDelete = (id: number) => {
    if (!confirm("¿Estás seguro de que deseas eliminar esta subcategoría?")) return;
    startTransition(async () => {
      try {
        const result = await deleteSubCategoryAction(id);
        if (result.success) {
          setFormSuccess("Subcategoría eliminada correctamente");
          fetchSubCategories();
        } else {
          setFormError(result.error || "Ocurrió un error al intentar eliminar la subcategoría");
        }
      } catch (err: any) {
        setFormError(err.message || "Error al intentar eliminar la subcategoría");
      }
    });
  };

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
        const result = editingId !== null
          ? await updateSubCategoryAction(editingId, payload)
          : await createSubCategoryAction(payload);

        if (result.success) {
          setFormSuccess(editingId !== null
            ? `¡Subcategoría "${payload.name}" actualizada correctamente!`
            : `¡Subcategoría "${payload.name}" registrada correctamente!`
          );
          cancelEdit();
          // Refresh list
          fetchSubCategories();
        } else {
          setFormError(result.error || "Ocurrió un error inesperado al guardar la subcategoría");
        }
      } catch (err: any) {
        setFormError(err.message || "Error de red al intentar guardar la subcategoría");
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
      editingId,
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
      startEdit,
      cancelEdit,
      handleDelete,
    },
  };
};

export default useSubCategoriesManager;
