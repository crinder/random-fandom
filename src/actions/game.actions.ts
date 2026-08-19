
import { gameService } from '@/services/game.service';
import { CreateGameDto } from '@/types/game.types';
import { revalidatePath } from 'next/cache';

export const createGameAction = async (data: CreateGameDto): Promise<void> => {
    try {
        const newGame = await gameService.createGame(data);
        revalidatePath('/admin/games');
    } catch (error: any) {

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

export const testGames = () => {
    return { success: true, message: 'Game sessions action is ready' };
};