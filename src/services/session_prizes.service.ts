import { sessionPrizesRepository } from '@/repositories/session_prizes.repository.js';
import { CreateSessionPrizesDto } from '@/types/session_prizes.types';

export class SessionPrizesService {
    async createSessionPrize(data: CreateSessionPrizesDto) {
        return sessionPrizesRepository.create(data);
    }

    async getAllSessionPrizes() {
        return sessionPrizesRepository.findAll();
    }
}

export const sessionPrizesService = new SessionPrizesService();