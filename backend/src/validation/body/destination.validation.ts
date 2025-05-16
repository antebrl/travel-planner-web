import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { destination } from '../../database/schema/destination.schema';

/**
 * @openapi
 * components:
 *   schemas:
 *     Activity:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the activity.
 *           example: Visit the Eiffel Tower
 *         address:
 *           type: string
 *           description: Address or location of the activity (optional).
 *           example: Champ de Mars, 5 Av. Anatole France, 75007 Paris, France
 *       required:
 *         - name
 *
 *     DestinationBase:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the destination.
 *           example: Paris
 *         description:
 *           type: string
 *           description: Optional description of the destination.
 *           example: The capital city of France, known for its art, fashion, and culture.
 *         images:
 *           type: array
 *           items:
 *             type: string
 *             format: url
 *             description: URL of an image representing the destination.
 *           description: Optional list of image URLs for the destination.
 *           example: ["https://example.com/paris1.jpg", "https://example.com/paris2.jpg"]
 *         activities:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Activity'
 *           description: List of activities available at the destination.
 *
 *     DestinationCreate:
 *       allOf:
 *         - $ref: '#/components/schemas/DestinationBase'
 *       required:
 *         - name
 *         - activities
 *
 *     DestinationUpdate:
 *       allOf:
 *         - $ref: '#/components/schemas/DestinationBase'
 *
 *     DestinationTrip:
 *       type: object
 *       properties:
 *         startDate:
 *           type: string
 *           format: date
 *           description: Start date for this destination within the trip (YYYY-MM-DD).
 *           example: '2025-05-15'
 *         endDate:
 *           type: string
 *           format: date
 *           description: End date for this destination within the trip (YYYY-MM-DD).
 *           example: '2025-05-18'
 *         trip:
 *           $ref: '#/components/schemas/Trip'
 *           description: The trip associated with this destination.
 *
 *     Destination:
 *       allOf:
 *         - $ref: '#/components/schemas/DestinationBase'
 *         - type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *               description: Unique identifier for the destination.
 *               example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef'
 *             trips:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/DestinationTrip'
 *               description: List of trips linked to the destination (present if withRelations=true).
 *           required:
 *             - id
 *             - name
 *             - activities
 */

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
