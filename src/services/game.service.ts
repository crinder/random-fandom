import { gameRepository } from '@/repositories/game.repository.js';
import { CreateGameDto } from '@/types/game.types';

export class GameService {
    async createGame(data: CreateGameDto) {
        const existingGame = await gameRepository.findByCode(data.code);
        if (existingGame) {
            throw new Error(`Ya existe un juego registrado con el código "${data.code}"`);
        }

        return gameRepository.create(data);
    }

    async getAllGames() {
        return gameRepository.findAll();
    }
}

export const gameService = new GameService();