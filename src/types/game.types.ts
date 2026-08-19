import { z } from 'zod';

export const createGameSchema = z.object({
    code: z
        .string({ message: 'El código es obligatorio' })
        .min(3, 'El código debe tener al menos 3 caracteres')
        .max(50, 'El código no puede superar los 50 caracteres')
        .trim(),
    name: z
        .string({ message: 'El nombre es obligatorio' })
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .max(100, 'El nombre no puede superar los 100 caracteres')
        .trim(),
    active: z.boolean().optional().default(true),
});

export type CreateGameDto = z.infer<typeof createGameSchema>;