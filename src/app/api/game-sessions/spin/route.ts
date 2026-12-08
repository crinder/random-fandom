import { NextResponse } from 'next/server';
import { gameSessionService } from '@/services/game_sessions.service';
import { resolveImageUrl } from '@/utils/images';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const sessionId = Number(body.sessionId);
        if (!sessionId) {
            throw new Error('El sessionId es obligatorio');
        }

        const result = await gameSessionService.spin(sessionId);
        const resolvedPrize = {
            ...result.wonPrize,
            imageUrl: resolveImageUrl(result.wonPrize.imageUrl),
        };

        return NextResponse.json(
            {
                success: true,
                data: {
                    wonPrize: resolvedPrize,
                    session: result.session
                }
            },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al girar la ruleta' },
            { status: 400 }
        );
    }
}
