'use server';

import { subCategoryService } from '@/services/subcategories.service';
import { CreateSubCategoriesDto } from '@/types/subcategories.types';
import { revalidatePath } from 'next/cache';

export const createSubCategoryAction = async (data: CreateSubCategoriesDto) => {
    try {
        const newSubCategory = await subCategoryService.createSubCategory(data);
        revalidatePath('/admin/subcategories');
        return { success: true, data: newSubCategory };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al crear la subcategoría' };
    }
};

export const getSubCategoriesAction = async () => {
    try {
        const subCategories = await subCategoryService.getAllSubCategories();
        return { success: true, data: subCategories };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al obtener las subcategorías' };
    }
};

export const updateSubCategoryAction = async (id: number, data: CreateSubCategoriesDto) => {
    try {
        const updatedSubCategory = await subCategoryService.updateSubCategory(id, data);
        revalidatePath('/admin/subcategories');
        return { success: true, data: updatedSubCategory };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al actualizar la subcategoría' };
    }
};

export const deleteSubCategoryAction = async (id: number) => {
    try {
        const deleted = await subCategoryService.deleteSubCategory(id);
        revalidatePath('/admin/subcategories');
        return { success: true, data: deleted };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al eliminar la subcategoría' };
    }
};

export const testSubCategoriesAction = async () => {
    return { success: true, message: 'SubCategories action is ready' };
};