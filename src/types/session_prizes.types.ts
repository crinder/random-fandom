import { z } from "zod";

export const sessionPrizesSchema = z.object({
    sessionId: z.number({ message: 'El session_id es obligatorio' }).int(),
    prizeId: z.number({ message: 'El prize_id es obligatorio' }).int(),
    wonAt: z.date().default(new Date()),
});

export type CreateSessionPrizesDto = z.infer<typeof sessionPrizesSchema>;