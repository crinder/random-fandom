import { z } from 'zod';

export const createSubCategoriesSchema = z.object({
    categoryId: z.number({ message: 'El ID de la categoría es obligatorio' }),
    slug: z
        .string()
        .min(3, 'El slug debe tener al menos 3 caracteres')
        .max(100, 'El slug no puede superar los 100 caracteres')
        .trim()
        .optional(),
    name: z
        .string({ message: 'El nombre es obligatorio' })
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .max(100, 'El nombre no puede superar los 100 caracteres')
        .trim(),
    active: z.boolean().optional().default(true),
});

export type CreateSubCategoriesDto = z.infer<typeof createSubCategoriesSchema>;