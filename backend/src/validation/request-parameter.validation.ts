import { z } from 'zod';
import { dateString } from './zod-helpers.validation';

/**
 * @openapi
 * components:
 *   parameters:
 *     TripId:
 *       name: tripId
 *       in: path
 *       description: The unique identifier of the trip
 *       required: true
 *       schema:
 *         type: string
 *         format: uuid
 * 
 *     DestinationId:
 *       name: destinationId
 *       in: path
 *       description: The unique identifier of the destination
 *       required: true
 *       schema:
 *         type: string
 *         format: uuid
 * 
 *     ParticipantId:
 *       name: participantId
 *       in: path
 *       description: The unique identifier of the participant
 *       required: true
 *       schema:
 *         type: string
 *         format: uuid
 * 
 *     ExpenseId:
 *       name: expenseId
 *       in: path
 *       description: The unique identifier of the expense
 *       required: true
 *       schema:
 *         type: string
 *         format: uuid
 */ 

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
