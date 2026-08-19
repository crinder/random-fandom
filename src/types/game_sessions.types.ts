import { z } from "zod";

export const createGameSessionSchema = z.object({
    plan_id: z.number({ message: 'El plan_id es obligatorio' }),
    spins_remaining: z.number({ message: 'El spins_remaining es obligatorio' }),
    spins_total: z.number({ message: 'El spins_total es obligatorio' }),
    status: z.string({ message: 'El status es obligatorio' }),
    active: z.boolean({ message: 'El active es obligatorio' }),
    subcategory_id: z.number({ message: 'El subcategory_id es obligatorio' }),
    user_id: z.number({ message: 'El user_id es obligatorio' })
});

export type CreateGameSessionDto = z.infer<typeof createGameSessionSchema>;