'use server';

import { categoryService } from '@/services/categories.service';
import { CreateCategoriesDto } from '@/types/categories.types';
import { revalidatePath } from 'next/cache';

// 1. Obtener categorías
export const getCategoriesAction = async () => {
    try {
        const categories = await categoryService.getAllCategories();
        return { success: true, data: categories };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al obtener categorías' };
    }
};

// 2. Crear categoría
export const createCategoryAction = async (data: CreateCategoriesDto) => {
    try {
        const newCategory = await categoryService.createCategory(data);

        // Invalida la caché para que la UI se actualice automáticamente
        revalidatePath('/admin/categories');

        return { success: true, data: newCategory };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al crear la categoría' };
    }
};

// 3. Test de prueba
export const testCategoriesAction = async () => {
    return { success: true, message: 'Categories action is ready' };
};