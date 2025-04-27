import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { destination } from '../../database/schema/destination.schema';

// Destination schemas
export const selectDestinationSchema = createSelectSchema(destination);
export const createDestinationSchema = createInsertSchema(destination, {
  name: z.string().min(1),
  description: z.string().optional(),
  images: z.array(z.string().url()).default([]),
  activities: z
    .array(
      z.object({
        name: z.string().min(1),
        address: z.string().optional(),
      }),
    )
    .default([]),
});

export const updateDestinationSchema = createDestinationSchema.partial();

export type DbDestination = z.infer<typeof selectDestinationSchema>;
export type CreateDestination = z.infer<typeof createDestinationSchema>;
export type UpdateDestination = z.infer<typeof updateDestinationSchema>;
