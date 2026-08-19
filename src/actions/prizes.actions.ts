'use server';

import { prizesService } from '@/services/prizes.service';
import { CreatePrizesDto } from '@/types/prizes.types';
import { revalidatePath } from 'next/cache';

export const createPrizesAction = async (data: CreatePrizesDto) => {
    try {
        const newPrizes = await prizesService.createPrize(data);
        revalidatePath('/admin/prizes');
        return { success: true, data: newPrizes };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al crear el premio' };
    }
};

export const getPrizesAction = async () => {
    try {
        const prizes = await prizesService.getAllPrizes();
        return { success: true, data: prizes };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al obtener los premios' };
    }
};

export const testPrizesAction = async () => {
    return { success: true, message: 'Prizes action is ready' };
};