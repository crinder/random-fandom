import { plansRepository } from '@/repositories/plans.repository.js';
import { CreatePlansDto } from '@/types/plans.types';

export class PlansService {
    async createPlans(data: CreatePlansDto) {
        return plansRepository.create(data);
    }

    async getAllPlans() {
        return plansRepository.findAll();
    }
}

export const plansService = new PlansService();