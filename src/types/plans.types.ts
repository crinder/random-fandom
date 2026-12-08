import { z } from 'zod';

export const createPlansSchema = z.object({
    game_id: z.number({ message: 'El ID del juego es obligatorio' }),
    category_id: z.number({ message: 'El ID de la categoría es obligatorio' }),
    subcategory_id: z.number().optional().nullable(),
    name: z
        .string({ message: 'El nombre es obligatorio' })
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .max(100, 'El nombre no puede superar los 100 caracteres')
        .trim(),
    price: z.number({ message: 'El precio es obligatorio' }),
    spins_count: z.number({ message: 'El número de giros es obligatorio' }),
    active: z.boolean().optional().default(true),
});

export type CreatePlansDto = z.infer<typeof createPlansSchema>;