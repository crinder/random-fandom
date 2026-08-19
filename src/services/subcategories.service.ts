import { subcategoriesRepository } from '@/repositories/subcategories.repository';
import { CreateSubCategoriesDto } from '@/types/subcategories.types';
import { generateSlug } from '@/utils/utils';

export class SubCategoryService {
    async createSubCategory(data: CreateSubCategoriesDto) {
        const slug = data.slug ? generateSlug(data.slug) : generateSlug(data.name);
        const existingSubCategory = await subcategoriesRepository.findBySlug(slug);
        if (existingSubCategory) {
            throw new Error(`Ya existe una subcategoría registrada con el código "${slug}"`);
        }

        return subcategoriesRepository.create({ ...data, slug });
    }

    async getAllSubCategories() {
        return subcategoriesRepository.findAll();
    }

    async updateSubCategory(id: number, data: CreateSubCategoriesDto) {
        const slug = data.slug ? generateSlug(data.slug) : generateSlug(data.name);
        const existingSubCategory = await subcategoriesRepository.findBySlug(slug);
        if (existingSubCategory && existingSubCategory.id !== id) {
            throw new Error(`Ya existe otra subcategoría registrada con el código "${slug}"`);
        }
        return subcategoriesRepository.update(id, { ...data, slug });
    }

    async deleteSubCategory(id: number) {
        return subcategoriesRepository.delete(id);
    }
}

export const subCategoryService = new SubCategoryService();