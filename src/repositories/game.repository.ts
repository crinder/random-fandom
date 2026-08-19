import { prisma } from '@/lib/prisma';
import { CreateGameDto } from '@/types/game.types';

export class GameRepository {
    async create(data: CreateGameDto) {
        return prisma.game.create({
            data: {
                code: data.code,
                name: data.name,
                active: data.active,
            },
        });
    }

    async findAll() {
        return prisma.game.findMany({
            where: { active: true },
            orderBy: { id: 'asc' },
        });
    }

    async findByCode(code: string) {
        return prisma.game.findUnique({
            where: { code },
        });
    }

    async findById(id: number) {
        return prisma.game.findUnique({
            where: { id },
        });
    }

    async update(id: number, data: CreateGameDto) {
        return prisma.game.update({
            where: { id },
            data: {
                code: data.code,
                name: data.name,
                active: data.active,
            },
        });
    }

    async delete(id: number) {
        return prisma.game.delete({
            where: { id },
        });
    }
}

export const gameRepository = new GameRepository();