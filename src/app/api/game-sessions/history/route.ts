import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { resolveImageUrl } from '@/utils/images';

export async function GET() {
    try {
        // Query all game sessions (mocking user_id = 1)
        const sessions = await prisma.gameSession.findMany({
            where: { userId: 1 },
            include: {
                plan: {
                    include: {
                        game: true,
                        category: true,
                        subcategory: true,
                    }
                },
                subcategory: true,
                sessionPrizes: {
                    include: {
                        prize: true
                    },
                    orderBy: { id: 'desc' }
                }
            },
            orderBy: { id: 'desc' } // Order by newest session first
        });

        // Resolve R2 URLs for won prizes recursively
        const resolvedSessions = sessions.map((session: any) => ({
            ...session,
            sessionPrizes: (session.sessionPrizes || []).map((sp: any) => ({
                ...sp,
                prize: sp.prize ? {
                    ...sp.prize,
                    imageUrl: resolveImageUrl(sp.prize.imageUrl)
                } : null
            }))
        }));

        return NextResponse.json(
            { success: true, data: resolvedSessions },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener el historial de sesiones' },
            { status: 500 }
        );
    }
}
