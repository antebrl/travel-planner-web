import { z } from 'zod';
import { dateString } from './zod-helpers.validation';

export const withRelationsQuerySchema = z.preprocess(
  (val) => val === 'true' || val === undefined || val === '',
  z.boolean().default(true),
);

export const idParamSchema = z.string().uuid({
  message: 'Invalid id format. Please provide a valid UUID.',
});

export const searchQuerySchema = z.string().optional();

export const destinationIdQuerySchema = z.string().uuid().optional();

export const getTripsSchema = z
  .object({
    search: searchQuerySchema,
    destinationId: destinationIdQuerySchema,
    withRelations: withRelationsQuerySchema,
    startDate: dateString.optional(),
    endDate: dateString.optional(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return data.endDate >= data.startDate;
      }
      return true;
    },
    {
      message: 'End date must be after start date',
    },
  );

export type TripQuery = z.infer<typeof getTripsSchema>;
