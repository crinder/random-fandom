import { NextResponse } from 'next/server';
import { gameSessionService } from '@/services/game_sessions.service';

export async function GET() {
    try {
        const sessions = await gameSessionService.getAllGameSessions();
        return NextResponse.json(
            { success: true, data: sessions },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener las sesiones de juego' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const newSession = await gameSessionService.createGameSession(body);
        return NextResponse.json(
            { success: true, data: newSession },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al crear la sesión de juego' },
            { status: 400 }
        );
    }
}
