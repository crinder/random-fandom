'use server';

import { gameService } from '@/services/game.service';
import { CreateGameDto } from '@/types/game.types';
import { revalidatePath } from 'next/cache';

export const createGameAction = async (data: CreateGameDto) => {
    try {
        const newGame = await gameService.createGame(data);
        revalidatePath('/admin/games');
        return { success: true, data: newGame };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al crear el juego' };
    }
};

export const getGames = async () => {
    try {
        const games = await gameService.getAllGames();
        return { success: true, data: games };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al obtener los juegos' };
    }
};

export const testGames = async () => {
    return { success: true, message: 'Game sessions action is ready' };
};