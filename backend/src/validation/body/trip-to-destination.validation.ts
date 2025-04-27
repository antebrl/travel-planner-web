import { z } from 'zod';
import { createDestinationSchema } from './destination.validation';
import { dateString } from '../zod-helpers.validation';

const destinationIdSchema = z.string().uuid();

export const destinationInTripSchema = z.object({
  startDate: dateString.optional(),
  endDate: dateString.optional(),
});

export const addExistingDestinationToTripSchema = z
  .object({
    destinationId: destinationIdSchema,
  })
  .merge(destinationInTripSchema);

//Either add a existing destination or a new one
export const addDestinationToTripSchema = z
  .union([
    addExistingDestinationToTripSchema,
    createDestinationSchema.merge(destinationInTripSchema),
  ])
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

export type AddDestinationToTrip = z.infer<typeof addDestinationToTripSchema>;
export type AddExistingDestinationToTrip = z.infer<
  typeof addExistingDestinationToTripSchema
>;
export type DestinationInTrip = z.infer<typeof destinationInTripSchema>;
