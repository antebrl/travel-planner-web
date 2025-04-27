import { z } from 'zod';

export const addParticipantSchema = z.object({
  name: z.string().min(1),
});

export type AddParticipant = z.infer<typeof addParticipantSchema>;
