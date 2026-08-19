'use server';

import { sessionPrizesService } from '@/services/session_prizes.service';
import { CreateSessionPrizesDto } from '@/types/session_prizes.types';
import { revalidatePath } from 'next/cache';

export const createSessionPrizeAction = async (data: CreateSessionPrizesDto) => {
    try {
        const newSessionPrize = await sessionPrizesService.createSessionPrize(data);
        revalidatePath('/admin/session-prizes');
        return { success: true, data: newSessionPrize };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al crear el premio de sesión' };
    }
};

export const getSessionPrizesAction = async () => {
    try {
        const sessionPrizes = await sessionPrizesService.getAllSessionPrizes();
        return { success: true, data: sessionPrizes };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al obtener los premios de sesión' };
    }
};

export const testSessionPrizesAction = async () => {
    return { success: true, message: 'Session prizes action is active' };
};