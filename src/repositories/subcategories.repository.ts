import { prisma } from '@/lib/prisma';
import { CreateSubCategoriesDto } from '@/types/subcategories.types';

export class SubCategoriesRepository {
    async create(data: CreateSubCategoriesDto) {
        return prisma.subcategory.create({
            data: {
                categoryId: data.categoryId,
                slug: data.slug!,
                name: data.name,
                active: data.active,
            },
        });
    }

    async findAll() {
        return prisma.subcategory.findMany({
            where: { active: true },
            include: { category: true },
            orderBy: { id: 'asc' },
        });
    }

    async findBySlug(slug: string) {
        return prisma.subcategory.findFirst({
            where: { slug },
        });
    }

    async findById(id: number) {
        return prisma.subcategory.findUnique({
            where: { id },
        });
    }

    async update(id: number, data: CreateSubCategoriesDto) {
        return prisma.subcategory.update({
            where: { id },
            data: {
                categoryId: data.categoryId,
                slug: data.slug!,
                name: data.name,
                active: data.active,
            },
        });
    }

    async delete(id: number) {
        return prisma.subcategory.delete({
            where: { id },
        });
    }
}

export const subcategoriesRepository = new SubCategoriesRepository();