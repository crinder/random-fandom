import { z } from 'zod';

export const createPrizesSchema = z.object({
    plan_id: z.number({ message: 'El plan_id es obligatorio' }),
    name: z.string({ message: 'El nombre es obligatorio' })
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .max(100, 'El nombre no puede superar los 100 caracteres')
        .trim(),
    image_url: z.string({ message: 'La imagen es obligatoria' }),
    stock: z.number({ message: 'El stock es obligatorio' }).optional().default(0),
    weight: z.number({ message: 'El peso es obligatorio' }).optional().default(0),
    is_loss: z.boolean().optional().default(false),
    active: z.boolean().optional().default(true),
});

export type CreatePrizesDto = z.infer<typeof createPrizesSchema>;