import { z } from "zod";

// Destination schema for creating new destinations
export const createDestinationSchema = z.object({
  name: z.string().min(1, "Name must be at least 1 character1"),
  description: z
    .string()
    .optional(),
  images: z.array(z.string().url()).default([]),
  activities: z
    .array(
      z.object({
        name: z.string().min(1),
        address: z.string().optional(),
      })
    )
    .default([]),
});

export const updateDestinationSchema = createDestinationSchema.partial();

// Type definitions based on schemas
export type CreateDestinationFormValues = z.infer<
  typeof createDestinationSchema
>;
export type UpdateDestinationFormValues = z.infer<
  typeof updateDestinationSchema
>;
