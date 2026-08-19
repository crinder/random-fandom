import { gameRepository } from '@/repositories/game.repository';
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

    async updateGame(id: number, data: CreateGameDto) {
        const existingGame = await gameRepository.findByCode(data.code);
        if (existingGame && existingGame.id !== id) {
            throw new Error(`Ya existe otro juego registrado con el código "${data.code}"`);
        }
        return gameRepository.update(id, data);
    }

    async deleteGame(id: number) {
        return gameRepository.delete(id);
    }
}

export const gameService = new GameService();