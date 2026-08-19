import { plansRepository } from '@/repositories/plans.repository';
import { CreatePlansDto } from '@/types/plans.types';

export class PlansService {
    async createPlans(data: CreatePlansDto) {
        return plansRepository.create(data);
    }

    async getAllPlans() {
        return plansRepository.findAll();
    }

    async updatePlans(id: number, data: CreatePlansDto) {
        return plansRepository.update(id, data);
    }

    async deletePlans(id: number) {
        return plansRepository.delete(id);
    }
}

export const plansService = new PlansService();