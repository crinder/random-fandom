"use client";

import React from "react";
import { useSubCategoriesManager } from "@/hooks/admin/useSubCategoriesManager";
import SubCategoryForm from "@/components/admin/subcategories/SubCategoryForm";
import SubCategoryList from "@/components/admin/subcategories/SubCategoryList";

export default function SubCategoriesAdminPage() {
  const { state, actions } = useSubCategoriesManager();

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Form Section */}
      <div className="lg:col-span-5">
        <SubCategoryForm state={state} actions={actions} />
      </div>

      {/* List Section */}
      <div className="lg:col-span-7">
        <SubCategoryList state={state} />
      </div>
    </div>
  );
}
