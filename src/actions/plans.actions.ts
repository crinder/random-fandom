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

export const updatePlansAction = async (id: number, data: CreatePlansDto) => {
    try {
        const updatedPlans = await plansService.updatePlans(id, data);
        revalidatePath('/admin/plans');
        return { success: true, data: updatedPlans };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al actualizar el plan' };
    }
};

export const deletePlansAction = async (id: number) => {
    try {
        const deleted = await plansService.deletePlans(id);
        revalidatePath('/admin/plans');
        return { success: true, data: deleted };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al eliminar el plan' };
    }
};

export const testPlansAction = async () => {
    return { success: true, message: 'Plans action is ready' };
};