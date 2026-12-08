import { prizesRepository } from '@/repositories/prizes.repository';
import { CreatePrizesDto } from '@/types/prizes.types';

export class PrizesService {
    async createPrize(data: CreatePrizesDto) {
        return prizesRepository.create(data);
    }

    async getAllPrizes(planId?: number) {
        return prizesRepository.findAll(planId);
    }

    async updatePrize(id: number, data: CreatePrizesDto) {
        return prizesRepository.update(id, data);
    }

    async deletePrize(id: number) {
        return prizesRepository.delete(id);
    }
}

export const prizesService = new PrizesService();