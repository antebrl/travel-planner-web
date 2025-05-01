import { z } from 'zod';
import { createDestinationSchema } from './destination.validation';
import { dateString } from '../zod-helpers.validation';

/**
 * @openapi
 * components:
 *   schemas:
 *     TripDestinationLinkExisting:
 *       type: object
 *       properties:
 *         destinationId:
 *           type: string
 *           format: uuid
 *           description: The UUID of the existing destination to link.
 *         startDate:
 *           type: string
 *           format: date
 *           description: Optional start date for this destination within the trip (YYYY-MM-DD).
 *         endDate:
 *           type: string
 *           format: date
 *           description: Optional end date for this destination within the trip (YYYY-MM-DD).
 *       required:
 *         - destinationId
 * 
 *     TripDestinationCreateNew:
 *       allOf:
 *         - $ref: '#/components/schemas/DestinationCreate'
 *         - type: object
 *           properties:
 *             startDate:
 *               type: string
 *               format: date
 *               description: Optional start date for this new destination within the trip (YYYY-MM-DD).
 *             endDate:
 *               type: string
 *               format: date
 *               description: Optional end date for this new destination within the trip (YYYY-MM-DD).
 *       required:
 *         - name
 *         - activities
 * 
 *     TripDestinationUpdate:
 *       type: object
 *       properties:
 *         startDate:
 *           type: string
 *           format: date
 *           description: Optional updated start date for this destination within the trip (YYYY-MM-DD).
 *         endDate:
 *           type: string
 *           format: date
 *           description: Optional updated end date for this destination within the trip (YYYY-MM-DD).
 * 
 *     TripDestination:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Unique identifier for the destination itself.
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         images:
 *           type: array
 *           items:
 *             type: string
 *             format: url
 *         activities:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Activity'
 *         tripId:
 *            type: string
 *            format: uuid
 *            description: ID of the trip this destination is linked to.
 *         startDate:
 *           type: string
 *           format: date
 *           description: Start date for this destination within the trip (YYYY-MM-DD).
 *         endDate:
 *           type: string
 *           format: date
 *           description: End date for this destination within the trip (YYYY-MM-DD).
 *       required:
 *         - id
 *         - name
 *         - activities
 *         - tripId
 * 
 *     WeatherForecast:
 *       type: object
 *       description: Placeholder for the structure of weather forecast data. Actual structure depends on the weather service used.
 *       properties:
 *         summary:
 *           type: string
 *           example: Partly cloudy
 *         temperature:
 *           type: number
 *           format: float
 *           example: 22.5
 *         unit:
 *           type: string
 *           example: Celsius
 *         dailyForecasts:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               date:
 *                 type: string
 *                 format: date
 *               minTemp:
 *                 type: number
 *                 format: float
 *               maxTemp:
 *                 type: number
 *                 format: float
 *               description:
 *                 type: string
 *       example:
 *         summary: Mixed conditions over the period
 *         temperature: null
 *         unit: Celsius
 *         dailyForecasts:
 *           - date: '2025-07-20'
 *             minTemp: 18.0
 *             maxTemp: 25.0
 *             description: Sunny intervals
 *           - date: '2025-07-21'
 *             minTemp: 19.5
 *             maxTemp: 26.0
 *             description: Light rain showers
 */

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
