"use client";

import React from "react";
import { useSubCategoriesManager } from "@/hooks/admin/useSubCategoriesManager";
import SubCategoryForm from "@/components/admin/subcategories/SubCategoryForm";
import SubCategoryList from "@/components/admin/subcategories/SubCategoryList";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SubCategoriesAdminPage() {
  const { state, actions } = useSubCategoriesManager();

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Back button */}
      <div className="lg:col-span-12">
        <Link
          href="/admin/categories"
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/60 transition-all hover:bg-white/[0.08] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a Categorías
        </Link>
      </div>

      {/* Form Section */}
      <div className="lg:col-span-5">
        <SubCategoryForm state={state} actions={actions} />
      </div>

      {/* List Section */}
      <div className="lg:col-span-7">
        <SubCategoryList state={state} actions={actions} />
      </div>
    </div>
  );
}
