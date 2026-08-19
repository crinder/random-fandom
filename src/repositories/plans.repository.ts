import { prisma } from '@/lib/prisma';
import { CreatePlansDto } from '@/types/plans.types';

export class PlansRepository {
    async create(data: CreatePlansDto) {
        return prisma.plan.create({
            data: {
                gameId: data.game_id,
                categoryId: data.category_id,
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
            orderBy: { id: 'asc' },
        });
    }

}

export const plansRepository = new PlansRepository();