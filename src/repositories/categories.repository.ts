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

    async findById(id: number) {
        return prisma.category.findUnique({
            where: { id },
        });
    }

    async update(id: number, data: CreateCategoriesDto) {
        return prisma.category.update({
            where: { id },
            data: {
                slug: data.slug!,
                name: data.name,
                active: data.active,
            },
        });
    }

    async delete(id: number) {
        return prisma.category.delete({
            where: { id },
        });
    }
}

export const categoriesRepository = new CategoriesRepository();