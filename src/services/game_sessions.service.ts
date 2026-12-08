import { gameSessionRepository } from '@/repositories/game_sessions.repository';
import { CreateGameSessionDto } from '@/types/game_sessions.types';
import { prisma } from '@/lib/prisma';

export class GameSessionService {

    async createGameSession(data: CreateGameSessionDto) {
        let finalSubcategoryId = data.subcategory_id;

        // If no subcategory_id is provided, select one randomly from the category
        if (!finalSubcategoryId) {
            const plan = await prisma.plan.findUnique({
                where: { id: data.plan_id },
            });

            if (plan) {
                if (plan.subcategoryId) {
                    finalSubcategoryId = plan.subcategoryId;
                } else {
                    const subcategories = await prisma.subcategory.findMany({
                        where: {
                            categoryId: plan.categoryId,
                            active: true,
                        },
                    });

                    if (subcategories.length > 0) {
                        const randomIndex = Math.floor(Math.random() * subcategories.length);
                        finalSubcategoryId = subcategories[randomIndex].id;
                    }
                }
            }
        }

        return gameSessionRepository.create({
            ...data,
            subcategory_id: finalSubcategoryId ?? undefined,
        });
    }

    async getAllGameSessions() {
        return gameSessionRepository.findAll();
    }

    async spin(sessionId: number) {
        const session = await prisma.gameSession.findUnique({
            where: { id: sessionId },
            include: {
                plan: {
                    include: {
                        prizes: {
                            where: { active: true }
                        }
                    }
                }
            }
        });

        if (!session) {
            throw new Error('Sesión de juego no encontrada');
        }

        if (session.status !== 'ACTIVE' || session.spinsRemaining <= 0) {
            throw new Error('No te quedan giros disponibles en esta sesión');
        }

        const prizes = session.plan.prizes;
        if (prizes.length === 0) {
            throw new Error('Este plan no tiene premios configurados');
        }

        // Weighted random selection
        const totalWeight = prizes.reduce((sum, p) => sum + p.weight, 0);
        let wonPrize;
        if (totalWeight <= 0) {
            // Fallback to simple random if all weights are 0
            const randomIndex = Math.floor(Math.random() * prizes.length);
            wonPrize = prizes[randomIndex];
        } else {
            const randomValue = Math.random() * totalWeight;
            let currentSum = 0;
            wonPrize = prizes[0];
            for (const prize of prizes) {
                currentSum += prize.weight;
                if (randomValue <= currentSum) {
                    wonPrize = prize;
                    break;
                }
            }
        }

        const nextSpinsRemaining = session.spinsRemaining - 1;
        const nextStatus = nextSpinsRemaining === 0 ? 'FINISHED' : 'ACTIVE';

        // Update session spins remaining
        const updatedSession = await prisma.gameSession.update({
            where: { id: sessionId },
            data: {
                spinsRemaining: nextSpinsRemaining,
                status: nextStatus,
            }
        });

        // Record the won prize
        await prisma.sessionPrize.create({
            data: {
                sessionId: sessionId,
                prizeId: wonPrize.id,
            }
        });

        return {
            wonPrize,
            session: updatedSession
        };
    }
}

export const gameSessionService = new GameSessionService();