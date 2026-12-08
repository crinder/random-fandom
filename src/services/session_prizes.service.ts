import { sessionPrizesRepository } from '@/repositories/session_prizes.repository';
import { CreateSessionPrizesDto } from '@/types/session_prizes.types';

export class SessionPrizesService {
    async createSessionPrize(data: CreateSessionPrizesDto) {
        return sessionPrizesRepository.create(data);
    }

    async getAllSessionPrizes(sessionId?: number) {
        return sessionPrizesRepository.findAll(sessionId);
    }
}

export const sessionPrizesService = new SessionPrizesService();