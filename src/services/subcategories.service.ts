import { subcategoriesRepository } from '@/repositories/subcategories.repository.js';
import { CreateSubCategoriesDto } from '@/types/subcategories.types';
import { generateSlug } from '@/utils/utils.js';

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
}

export const subCategoryService = new SubCategoryService();