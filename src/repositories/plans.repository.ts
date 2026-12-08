import { prisma } from '@/lib/prisma';
import { CreatePlansDto } from '@/types/plans.types';

export class PlansRepository {
    async create(data: CreatePlansDto) {
        return prisma.plan.create({
            data: {
                gameId: data.game_id,
                categoryId: data.category_id,
                subcategoryId: data.subcategory_id,
                name: data.name,
                price: data.price,
                spinsCount: data.spins_count,
                active: data.active,
            },
        });
    }

    async findAll() {
        return prisma.plan.findMany({
            where: { active: true },
            include: { game: true, category: true, subcategory: true, prizes: true },
            orderBy: { id: 'asc' },
        });
    }

    async findById(id: number) {
        return prisma.plan.findUnique({
            where: { id },
            include: { game: true, category: true, subcategory: true, prizes: true },
        });
    }

    async update(id: number, data: CreatePlansDto) {
        return prisma.plan.update({
            where: { id },
            data: {
                gameId: data.game_id,
                categoryId: data.category_id,
                subcategoryId: data.subcategory_id,
                name: data.name,
                price: data.price,
                spinsCount: data.spins_count,
                active: data.active,
            },
        });
    }

    async delete(id: number) {
        return prisma.plan.delete({
            where: { id },
        });
    }
}

export const plansRepository = new PlansRepository();