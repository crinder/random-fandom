import { prizesRepository } from '@/repositories/prizes.repository.js';
import { CreatePrizesDto } from '@/types/prizes.types';

export class PrizesService {
    async createPrize(data: CreatePrizesDto) {
        return prizesRepository.create(data);
    }

    async getAllPrizes() {
        return prizesRepository.findAll();
    }
}

export const prizesService = new PrizesService();