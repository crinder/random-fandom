'use server';

import { plansService } from '@/services/plans.service';
import { CreatePlansDto } from '@/types/plans.types';
import { revalidatePath } from 'next/cache';

export const createPlansAction = async (data: CreatePlansDto) => {
    try {
        const newPlans = await plansService.createPlans(data);
        revalidatePath('/admin/plans');
        return { success: true, data: newPlans };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al crear el plan' };
    }
};

export const getPlansAction = async () => {
    try {
        const plans = await plansService.getAllPlans();
        return { success: true, data: plans };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al obtener los planes' };
    }
};

export const testPlansAction = async () => {
    return { success: true, message: 'Plans action is ready' };
};