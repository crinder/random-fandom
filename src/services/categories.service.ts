import { categoriesRepository } from '@/repositories/categories.repository';
import { CreateCategoriesDto } from '@/types/categories.types';
import { generateSlug } from '@/utils/utils';

export class CategoryService {
    async createCategory(data: CreateCategoriesDto) {
        const slug = data.slug ? generateSlug(data.slug) : generateSlug(data.name);
        const existingGame = await categoriesRepository.findBySlug(slug);
        if (existingGame) {
            throw new Error(`Ya existe una categoría registrada con el código "${slug}"`);
        }

        return categoriesRepository.create({ ...data, slug });
    }

    async getAllCategories() {
        return categoriesRepository.findAll();
    }
}

export const categoryService = new CategoryService();