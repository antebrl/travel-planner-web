import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { trip } from '../../database/schema/trip.schema';
import { dateString } from '../zod-helpers.validation';

// Trip schemas
export const selectTripSchema = createSelectSchema(trip);
export const createTripSchema = createInsertSchema(trip, {
  name: z.string().min(1),
  description: z.string().optional(),
  startDate: dateString.optional(),
  endDate: dateString.optional(),
  imageUrl: z.string().url().optional(),
  budget: z.number().int().positive().optional(), // in cents
})
  .extend({
    // Add participants when creating a trip
    participants: z
      .array(
        z.object({
          name: z.string().min(1),
        }),
      )
      .optional(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        //startDate should not be after endDate
        return new Date(data.startDate) <= new Date(data.endDate);
      }
      return true;
    },
    {
      message: 'End date must be after start date',
    },
  );

export const updateTripSchema = z
  .object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    startDate: dateString.optional(),
    endDate: dateString.optional(),
    imageUrl: z.string().url().optional(),
    budget: z.number().int().positive().optional(), // in cents
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return new Date(data.startDate) <= new Date(data.endDate);
      }
      return true;
    },
    {
      message: 'End date must be after start date',
    },
  );

export type DbTrip = z.infer<typeof selectTripSchema>;
export type CreateTrip = z.infer<typeof createTripSchema>;
export type UpdateTrip = z.infer<typeof updateTripSchema>;
