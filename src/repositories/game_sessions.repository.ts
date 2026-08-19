import { prisma } from '@/lib/prisma';
import { CreateGameSessionDto } from '@/types/game_sessions.types';

export class GameSessionRepository {
    async create(data: CreateGameSessionDto) {
        return prisma.gameSession.create({
            data: {
                planId: data.plan_id,
                spinsRemaining: data.spins_remaining,
                spinsTotal: data.spins_total,
                status: data.status,
                subcategoryId: data.subcategory_id,
                userId: data.user_id,
            },
        });
    }

    async findAll() {
        return prisma.gameSession.findMany({
            where: { status: 'ACTIVE' },
            orderBy: { id: 'asc' },
        });
    }

    async findById(id: number) {
        return prisma.gameSession.findUnique({
            where: { id },
        });
    }
}

export const gameSessionRepository = new GameSessionRepository();