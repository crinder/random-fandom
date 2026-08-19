import { NextResponse } from 'next/server';
import { gameService } from '@/services/game.service';

export async function GET() {
    try {
        const games = await gameService.getAllGames();
        return NextResponse.json(
            { success: true, data: games },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener los juegos' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const newGame = await gameService.createGame(body);
        return NextResponse.json(
            { success: true, data: newGame },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al crear el juego' },
            { status: 400 }
        );
    }
}
