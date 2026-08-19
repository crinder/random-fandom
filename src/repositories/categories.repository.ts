import { prisma } from '@/lib/prisma';
import { CreateCategoriesDto } from '@/types/categories.types';

export class CategoriesRepository {
    async create(data: CreateCategoriesDto) {
        return prisma.category.create({
            data: {
                slug: data.slug!,
                name: data.name,
                active: data.active,
            },
        });
    }

    async findAll() {
        return prisma.category.findMany({
            where: { active: true },
            orderBy: { id: 'asc' },
        });
    }

    async findBySlug(slug: string) {
        return prisma.category.findUnique({
            where: { slug },
        });
    }
}

export const categoriesRepository = new CategoriesRepository();