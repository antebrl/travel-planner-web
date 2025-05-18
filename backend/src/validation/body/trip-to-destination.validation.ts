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
 *         destination:
 *           $ref: '#/components/schemas/Destination'
 *           description: The destination details.
 *       required:
 *         - destination
 *
 *     WeatherForecast:
 *       type: array
 *       description: Weather forecast data for multiple days
 *       items:
 *         type: object
 *         properties:
 *           datetime:
 *             type: string
 *             format: date
 *             description: The date of the forecast in YYYY-MM-DD format
 *           tempmax:
 *             type: number
 *             format: float
 *             description: Maximum temperature for the day
 *           tempmin:
 *             type: number
 *             format: float
 *             description: Minimum temperature for the day
 *           temp:
 *             type: number
 *             format: float
 *             description: Average temperature for the day
 *           conditions:
 *             type: string
 *             description: Weather conditions description
 *           icon:
 *             type: string
 *             description: Icon code for the weather condition
 *           source:
 *             type: string
 *             description: Source of the forecast data
 *       example:
 *         - datetime: '2025-05-19'
 *           tempmax: 22.7
 *           tempmin: 11.3
 *           temp: 17.5
 *           conditions: 'Partially cloudy'
 *           icon: 'partly-cloudy-day'
 *           source: 'fcst'
 *         - datetime: '2025-05-20'
 *           tempmax: 23.9
 *           tempmin: 12.4
 *           temp: 18.0
 *           conditions: 'Partially cloudy'
 *           icon: 'partly-cloudy-day'
 *           source: 'fcst'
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
