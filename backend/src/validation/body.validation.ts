import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { destination } from '../database/schema/destination.schema';
import { trip } from '../database/schema/trip.schema';

// Helper to validate date string
export const dateString = z.string().refine((val) => {
  const date = new Date(val);
  return !isNaN(date.getTime());
}, {
  message: "Invalid date",
});

// Destination schemas
export const selectDestinationSchema = createSelectSchema(destination);
export const createDestinationSchema = createInsertSchema(destination, {
  name: z.string().min(1),
  description: z.string().optional(),
});

export const updateDestinationSchema = createDestinationSchema.partial();

// Trip schemas
export const selectTripSchema = createSelectSchema(trip);
export const createTripSchema = createInsertSchema(trip, {
  name: z.string().min(1),
  description: z.string().optional(),
  startDate: dateString.optional(),
  endDate: dateString.optional(),
  imageUrl: z.string().url().optional(),
}).refine((data) => {
  if (data.startDate && data.endDate) {
    //startDate not after endDate
    return new Date(data.startDate) <= new Date(data.endDate);
  }
  return true;
}, {
  message: "End date must be after start date",
});

export const updateTripSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  startDate: dateString.optional(),
  endDate: dateString.optional(),
  imageUrl: z.string().url().optional(),
}).refine((data) => {
  if (data.startDate && data.endDate) {
    return new Date(data.startDate) <= new Date(data.endDate);
  }
  return true;
}, {
  message: "End date must be after start date",
});

const destinationIdSchema = z.string().uuid();

//Either add a existing destination or a new one
export const addDestinationToTripSchema = z.union([
  z.object({
    destinationId: destinationIdSchema,
  }),
  createDestinationSchema,
])

export const removeDestinationFromTripSchema = z.object({
  destinationId: destinationIdSchema
});

// Types
export type DbDestination = z.infer<typeof selectDestinationSchema>;
export type CreateDestination = z.infer<typeof createDestinationSchema>;
export type UpdateDestination = z.infer<typeof updateDestinationSchema>;

export type DbTrip = z.infer<typeof selectTripSchema>;
export type CreateTrip = z.infer<typeof createTripSchema>;
export type UpdateTrip = z.infer<typeof updateTripSchema>;
export type AddDestinationToTrip = z.infer<typeof addDestinationToTripSchema>;