import { gameSessionRepository } from '@/repositories/game_sessions.repository.js';
import { CreateGameSessionDto } from '@/types/game_sessions.types';

export class GameSessionService {

    async createGameSession(data: CreateGameSessionDto) {
        return gameSessionRepository.create(data);
    }

    async getAllGameSessions() {
        return gameSessionRepository.findAll();
    }
}

export const gameSessionService = new GameSessionService();