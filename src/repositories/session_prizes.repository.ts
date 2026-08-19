import { prisma } from '@/lib/prisma';
import { CreateSessionPrizesDto } from '@/types/session_prizes.types';

export class SessionPrizesRepository {
    async create(data: CreateSessionPrizesDto) {
        return prisma.sessionPrize.create({
            data
        });
    }

    async findAll() {
        return prisma.sessionPrize.findMany({
            orderBy: { id: 'asc' },
        });
    }

    async findById(id: number) {
        return prisma.sessionPrize.findUnique({
            where: { id },
        });
    }

    async update(id: number, data: CreateSessionPrizesDto) {
        return prisma.sessionPrize.update({
            where: { id },
            data: data
        });
    }

    async delete(id: number) {
        return prisma.sessionPrize.delete({
            where: { id },
        });
    }
}

export const sessionPrizesRepository = new SessionPrizesRepository();