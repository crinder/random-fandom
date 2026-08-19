'use server';

import { prizesService } from '@/services/prizes.service';
import { revalidatePath } from 'next/cache';
import { uploadToR2 } from '@/lib/r2';

const getBaseUrl = () => {
    const publicUrl = (process.env.CLOUDFLARE_R2_PUBLIC_URL || "").trim();
    const accountId = process.env.CLOUDFLARE_R2_ACCOUNT_ID || "";
    const bucketName = process.env.CLOUDFLARE_R2_BUCKET_NAME || "";

    let baseUrl = publicUrl
        ? publicUrl.replace(/\/$/, "")
        : `https://${bucketName}.${accountId}.r2.cloudflarestorage.com`;

    if (publicUrl && !/^https?:\/\//i.test(baseUrl)) {
        baseUrl = `https://${baseUrl}`;
    }
    return baseUrl;
};

const resolveImageUrl = (imageUrl: string | null) => {
    if (!imageUrl) return "";
    if (/^https?:\/\//i.test(imageUrl) || imageUrl.startsWith("data:")) {
        return imageUrl;
    }
    return `${getBaseUrl()}/${imageUrl}`;
};

export const createPrizesAction = async (formData: FormData) => {
    try {
        const name = formData.get('name') as string;
        const planId = Number(formData.get('plan_id'));
        const stock = Number(formData.get('stock'));
        const weight = Number(formData.get('weight'));
        const isLoss = formData.get('is_loss') === 'true';
        const active = formData.get('active') === 'true';
        const file = formData.get('image') as File;

        console.log("[SERVER ACTION] Received FormData fields:", { name, planId, stock, weight, isLoss, active });
        console.log("[SERVER ACTION] Received file type:", file ? typeof file : "null");
        if (file) {
            console.log("[SERVER ACTION] File name:", file.name, "File size:", file.size, "File type:", file.type);
        }

        if (!file || file.size === 0) {
            throw new Error('La imagen es obligatoria');
        }

        // Convert File to Buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const key = `prizes/${Date.now()}-${Math.random().toString(36).substring(2, 7)}.webp`;

        // Upload to Cloudflare R2
        await uploadToR2(buffer, key, 'image/webp');

        // Store relative key path in database
        const newPrizes = await prizesService.createPrize({
            plan_id: planId,
            name,
            image_url: key,
            stock,
            weight,
            is_loss: isLoss,
            active,
        });

        const resolvedPrize = {
            ...newPrizes,
            imageUrl: resolveImageUrl(newPrizes.imageUrl),
        };

        revalidatePath('/admin/prizes');
        return { success: true, data: resolvedPrize };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al crear el premio' };
    }
};

export const getPrizesAction = async () => {
    try {
        const prizes = await prizesService.getAllPrizes();
        const resolvedPrizes = prizes.map((prize) => ({
            ...prize,
            imageUrl: resolveImageUrl(prize.imageUrl),
        }));
        return { success: true, data: resolvedPrizes };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al obtener los premios' };
    }
};

export const updatePrizesAction = async (id: number, formData: FormData) => {
    try {
        const name = formData.get('name') as string;
        const planId = Number(formData.get('plan_id'));
        const stock = Number(formData.get('stock'));
        const weight = Number(formData.get('weight'));
        const isLoss = formData.get('is_loss') === 'true';
        const active = formData.get('active') === 'true';
        const file = formData.get('image') as File;
        let imageUrl = formData.get('image_url_existing') as string || '';

        if (file && file.size > 0) {
            const arrayBuffer = await file.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            const key = `prizes/${Date.now()}-${Math.random().toString(36).substring(2, 7)}.webp`;
            await uploadToR2(buffer, key, 'image/webp');
            imageUrl = key;
        }

        const updatedPrize = await prizesService.updatePrize(id, {
            plan_id: planId,
            name,
            image_url: imageUrl,
            stock,
            weight,
            is_loss: isLoss,
            active,
        });

        const resolvedPrize = {
            ...updatedPrize,
            imageUrl: resolveImageUrl(updatedPrize.imageUrl),
        };

        revalidatePath('/admin/prizes');
        return { success: true, data: resolvedPrize };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al actualizar el premio' };
    }
};

export const deletePrizesAction = async (id: number) => {
    try {
        const deleted = await prizesService.deletePrize(id);
        revalidatePath('/admin/prizes');
        return { success: true, data: deleted };
    } catch (error: any) {
        return { success: false, error: error.message || 'Error al eliminar el premio' };
    }
};

export const testPrizesAction = async () => {
    return { success: true, message: 'Prizes action is ready' };
};