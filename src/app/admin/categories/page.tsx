"use client";

import React from "react";
import { useCategoriesManager } from "@/hooks/admin/useCategoriesManager";
import CategoryForm from "@/components/admin/categories/CategoryForm";
import CategoryList from "@/components/admin/categories/CategoryList";

export default function CategoriesAdminPage() {
  const { state, actions } = useCategoriesManager();

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Form Section */}
      <div className="lg:col-span-5">
        <CategoryForm state={state} actions={actions} />
      </div>

      {/* List Section */}
      <div className="lg:col-span-7">
        <CategoryList state={state} actions={actions} />
      </div>
    </div>
  );
}
