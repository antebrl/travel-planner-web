import { z } from 'zod';

// Helper to validate date string
export const dateString = z.string().refine(
  (val) => {
    const date = new Date(val);
    return !isNaN(date.getDate());
  },
  {
    message: 'Invalid date',
  },
);

// Helper for validating URLs
export const urlString = z.string().url();

// Helper for validating numeric strings and transforming to numbers
export const numericString = z
  .string()
  .refine((val) => !isNaN(Number(val)), {
    message: 'Must be a valid number',
  })
  .transform((val) => Number(val));
