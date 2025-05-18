import { Router } from 'express';
import { TripController } from '../../controller/trip.controller';
import { IdParamMiddleware } from '../../middleware/id-param.middleware';

export class TripDestinationRoutes {
  private router: Router;

  constructor(private readonly tripController: TripController) {
    this.router = Router({ mergeParams: true });
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    /**
     * @openapi
     * /trips/{tripId}/destinations:
     *   post:
     *     tags: [Trip Destinations]
     *     summary: Add Destination to Trip
     *     description: Adds a destination to a trip. Can either link an existing destination or create a new one and link it.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *     requestBody:
     *       description: Information to link or create a destination for the trip. Provide *either* `destinationId` *or* the details to create a new destination (`name`, etc.).
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             oneOf:
     *               - $ref: '#/components/schemas/TripDestinationLinkExisting'
     *               - $ref: '#/components/schemas/TripDestinationCreateNew'
     *     responses:
     *       201:
     *         description: Destination added or linked successfully. Returns the TripDestination link details.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/TripDestination'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.post(
      '/',
      this.tripController.addDestinationToTrip.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}/destinations:
     *   get:
     *     tags: [Trip Destinations]
     *     summary: Get all destinations of a trip
     *     description: Retrieves all destinations associated with a specific trip.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *     responses:
     *       200:
     *         description: List of destinations in the trip.
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/TripDestination'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/',
      this.tripController.getDestinationsInTrip.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}/destinations/{destinationId}:
     *   get:
     *     tags: [Trip Destinations]
     *     summary: Get Destination in Trip
     *     description: Retrieves details about a specific destination as it relates to a specific trip (including trip-specific dates).
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - $ref: '#/components/parameters/DestinationId'
     *     responses:
     *       200:
     *         description: Details of the destination within the context of the trip.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/TripDestination'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/:destinationId',
      this.tripController.getDestinationInTripById.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}/destinations/{destinationId}:
     *   put:
     *     tags: [Trip Destinations]
     *     summary: Update Destination in Trip
     *     description: Updates the trip-specific details (like start/end dates) for a destination already linked to a trip.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - $ref: '#/components/parameters/DestinationId'
     *     requestBody:
     *       description: Trip-specific dates for the destination. Both fields are optional.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/TripDestinationUpdate'
     *     responses:
     *       200:
     *         description: Destination link updated successfully. Returns the updated link details.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/TripDestination'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.put(
      '/:destinationId',
      this.tripController.updateDestinationInTrip.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}/destinations/{destinationId}:
     *   delete:
     *     tags: [Trip Destinations]
     *     summary: Remove Destination from Trip
     *     description: Removes the link between a trip and a destination. Does not delete the destination itself.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - $ref: '#/components/parameters/DestinationId'
     *     responses:
     *       204:
     *         description: Destination link removed successfully. No content.
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.delete(
      '/:destinationId',
      this.tripController.removeDestinationFromTrip.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}/destinations/{destinationId}/weather:
     *   get:
     *     tags: [Trip Destinations]
     *     summary: Get Weather for Destination in Trip
     *     description: Returns weather forecast data for the destination during the trip's specified start and end dates for that destination link.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - $ref: '#/components/parameters/DestinationId'
     *     responses:
     *       200:
     *         description: Weather forecast data.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/WeatherForecast'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/:destinationId/weather',
      this.tripController.getWeatherForDestinationInTrip.bind(
        this.tripController,
      ),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}
