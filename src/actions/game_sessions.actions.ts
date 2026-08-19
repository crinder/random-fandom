'use server';
import { gameSessionService } from '@/services/game_sessions.service';
import { CreateGameSessionDto } from '@/types/game_sessions.types';
import { revalidatePath } from 'next/cache';

export const createGameSessionAction = async (data: CreateGameSessionDto) => {
    try {
        const newGameSession = await gameSessionService.createGameSession(data);
        revalidatePath('/admin/game-sessions');
        return { success: true, data: newGameSession };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al crear la sesión de juego' };
    }
};

export const getGameSessionsAction = async () => {
    try {
        const games = await gameSessionService.getAllGameSessions();
        return { success: true, data: games };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al obtener las sesiones de juego' };
    }
};

export const testGameSessionsAction = async () => {
    return { success: true, message: 'Game sessions action is ready' };
};