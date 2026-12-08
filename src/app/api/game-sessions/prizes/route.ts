import { NextResponse } from 'next/server';
import { sessionPrizesService } from '@/services/session_prizes.service';
import { resolveImageUrl } from '@/utils/images';

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const sessionId = Number(searchParams.get('sessionId'));
        if (!sessionId) {
            throw new Error('El sessionId es obligatorio');
        }

        const sessionPrizes = await sessionPrizesService.getAllSessionPrizes(sessionId);
        const resolved = sessionPrizes.map((sp: any) => ({
            ...sp,
            prize: sp.prize ? {
                ...sp.prize,
                imageUrl: resolveImageUrl(sp.prize.imageUrl)
            } : null
        }));

        return NextResponse.json(
            { success: true, data: resolved },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener los premios ganados' },
            { status: 400 }
        );
    }
}
