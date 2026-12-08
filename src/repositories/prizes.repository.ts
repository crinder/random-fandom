import { prisma } from '@/lib/prisma';
import { CreatePrizesDto } from '@/types/prizes.types';

export class PrizesRepository {
    async create(data: CreatePrizesDto) {
        return prisma.prize.create({
            data: {
                planId: data.plan_id,
                name: data.name,
                imageUrl: data.image_url,
                stock: data.stock,
                weight: data.weight,
                isLoss: data.is_loss,
                active: data.active,
            },
        });
    }

    async findAll(planId?: number) {
        return prisma.prize.findMany({
            where: {
                ...(planId ? { planId } : {})
            },
            include: {
                plan: {
                    include: {
                        game: true,
                        category: true,
                        subcategory: true,
                    }
                }
            },
            orderBy: { id: 'asc' },
        });
    }

    async findById(id: number) {
        return prisma.prize.findUnique({
            where: { id },
        });
    }

    async update(id: number, data: CreatePrizesDto) {
        return prisma.prize.update({
            where: { id },
            data: {
                planId: data.plan_id,
                name: data.name,
                imageUrl: data.image_url,
                stock: data.stock,
                weight: data.weight,
                isLoss: data.is_loss,
                active: data.active,
            },
        });
    }

    async delete(id: number) {
        return prisma.prize.delete({
            where: { id },
        });
    }

}

export const prizesRepository = new PrizesRepository();