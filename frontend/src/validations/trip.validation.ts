import { z } from 'zod';
import { dateString, numericString, urlString } from './zod-helpers.validation';

// Accept both string and number types for budget
const budget = z
  .union([
    numericString.refine((val) => val > 0 && Number.isInteger(val), {
      message: 'Budget must be a positive integer',
    }),
    z
      .number()
      .int('Budget must be an integer')
      .positive('Budget must be positive'),
  ])
  .optional();

// Trip schema for creating new trips
export const createTripSchema = z
  .object({
    name: z.string().min(1, 'Name must be at least 1 character'),
    description: z.string().optional(),
    imageUrl: urlString.optional(),
    startDate: dateString.optional(),
    endDate: dateString.optional(),
    participants: z
      .array(
        z.object({
          name: z.string().min(1),
        }),
      )
      .optional(),
    budget: budget,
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
      path: ['endDate'],
    },
  );

// Trip schema for editing trips
export const updateTripSchema = z
  .object({
    name: z.string().min(1, 'Name must be at least 1 character'),
    description: z.string().optional(),
    imageUrl: urlString.optional(),
    startDate: dateString.optional(),
    endDate: dateString.optional(),
    budget: budget,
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
      path: ['endDate'],
    },
  );

// Type definitions based on schemas
export type CreateTripFormValues = z.infer<typeof createTripSchema>;
export type UpdateTripFormValues = z.infer<typeof updateTripSchema>;
