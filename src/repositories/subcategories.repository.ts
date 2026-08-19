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
}

export const subcategoriesRepository = new SubCategoriesRepository();