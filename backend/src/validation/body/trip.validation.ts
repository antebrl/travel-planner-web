import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { trip } from '../../database/schema/trip.schema';
import { dateString } from '../zod-helpers.validation';

/**
 * @openapi
 * components:
 *   schemas:
 *     ParticipantBase:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the participant.
 *           example: John Doe
 * 
 *     ParticipantCreate:
 *       allOf:
 *        - $ref: '#/components/schemas/ParticipantBase'
 *       required:
 *         - name
 * 
 *     Participant:
 *       allOf:
 *        - $ref: '#/components/schemas/ParticipantBase'
 *        - type: object
 *          properties:
 *             id:
 *               type: string
 *               format: uuid
 *               description: Unique identifier for the participant.
 *               example: 'b2c3d4e5-f6a7-8901-2345-67890abcdef0'
 *          required:
 *            - id
 *            - name
 * 
 *     TripBase:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the trip.
 *           example: European Adventure
 *         description:
 *           type: string
 *           description: Optional description of the trip.
 *           example: A two-week tour across France and Italy.
 *         startDate:
 *           type: string
 *           format: date
 *           description: Optional start date of the trip (YYYY-MM-DD).
 *           example: '2025-07-15'
 *         endDate:
 *           type: string
 *           format: date
 *           description: Optional end date of the trip (YYYY-MM-DD).
 *           example: '2025-07-29'
 *         imageUrl:
 *           type: string
 *           format: url
 *           description: Optional URL for a cover image for the trip.
 *           example: https://example.com/trip_cover.jpg
 *         budget:
 *           type: integer
 *           format: int64
 *           description: Optional total budget for the trip, in integer cents.
 *           example: 500000
 * 
 *     TripCreate:
 *       allOf:
 *         - $ref: '#/components/schemas/TripBase'
 *         - type: object
 *           properties:
 *             participants:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ParticipantCreate'
 *               description: Optional list of participants to add initially.
 *       required:
 *         - name
 * 
 *     TripUpdate:
 *       allOf:
 *         - $ref: '#/components/schemas/TripBase'
 * 
 *     Trip:
 *       allOf:
 *         - $ref: '#/components/schemas/TripBase'
 *         - type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *               description: Unique identifier for the trip.
 *               example: 'c3d4e5f6-a7b8-9012-3456-7890abcdef01'
 *             participants:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Participant'
 *               description: List of participants (present if withRelations=true).
 *             destinations:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TripDestination'
 *               description: List of destinations linked to the trip (present if withRelations=true).
 *             expenses:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Expense'
 *               description: List of expenses for the trip (present if withRelations=true).
 *           required:
 *             - id
 *             - name
 */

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
