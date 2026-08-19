import { NextResponse } from 'next/server';
import { sessionPrizesService } from '@/services/session_prizes.service';

export async function GET() {
    try {
        const sessionPrizes = await sessionPrizesService.getAllSessionPrizes();
        return NextResponse.json(
            { success: true, data: sessionPrizes },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener los premios de sesión' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const newSessionPrize = await sessionPrizesService.createSessionPrize(body);
        return NextResponse.json(
            { success: true, data: newSessionPrize },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al crear el premio de sesión' },
            { status: 400 }
        );
    }
}
