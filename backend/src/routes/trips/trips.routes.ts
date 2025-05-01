import { Router } from 'express';
import { TripController } from '../../controller/trip.controller';
import { IdParamMiddleware } from '../../middleware/id-param.middleware';

export class TripsRoutes {
  private router: Router;

  constructor(
    private readonly tripController: TripController
  ) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    /**
     * @openapi
     * /trips:
     *   get:
     *     tags: [Trips]
     *     summary: Get All Trips
     *     description: Retrieves a list of trips based on optional filters.
     *     parameters:
     *       - name: search
     *         in: query
     *         description: Optional. Filter trips by name.
     *         required: false
     *         schema:
     *           type: string
     *       - name: destinationId
     *         in: query
     *         description: Optional. Filter trips containing this destination UUID.
     *         required: false
     *         schema:
     *           type: string
     *           format: uuid
     *       - name: withRelations
     *         in: query
     *         description: Optional. Include related data (destinations, participants, expenses). Defaults to true.
     *         required: false
     *         schema:
     *           type: boolean
     *           default: true
     *       - name: startDate
     *         in: query
     *         description: Optional. Filter trips starting on or after this date (YYYY-MM-DD).
     *         required: false
     *         schema:
     *           type: string
     *           format: date
     *       - name: endDate
     *         in: query
     *         description: Optional. Filter trips ending on or before this date (YYYY-MM-DD).
     *         required: false
     *         schema:
     *           type: string
     *           format: date
     *     responses:
     *       200:
     *         description: A list of trips. The structure might vary based on 'withRelations'.
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Trip'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/',
      this.tripController.getTrips.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips:
     *   post:
     *     tags: [Trips]
     *     summary: Create Trip
     *     description: Creates a new trip with the provided details.
     *     requestBody:
     *       description: Trip details to be created.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/TripCreate'
     *     responses:
     *       201:
     *         description: Trip created successfully. Returns the created trip with ID.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Trip'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.post(
      '/',
      this.tripController.createTrip.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}:
     *   get:
     *     tags: [Trips]
     *     summary: Get Trip by ID
     *     description: Retrieves a specific trip by its ID.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - name: withRelations
     *         in: query
     *         description: Optional. Include related data (destinations, participants, expenses). Defaults to true.
     *         required: false
     *         schema:
     *           type: boolean
     *           default: true
     *     responses:
     *       200:
     *         description: Specific trip details.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Trip'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/:tripId',
      this.tripController.getTripById.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}:
     *   put:
     *     tags: [Trips]
     *     summary: Update Trip
     *     description: Updates an existing trip. Allows partial updates.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *     requestBody:
     *       description: Trip properties to update. All fields are optional.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/TripUpdate'
     *     responses:
     *       200:
     *         description: Trip updated successfully. Returns the updated trip.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Trip'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.put(
      '/:tripId',
      this.tripController.updateTrip.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}:
     *   delete:
     *     tags: [Trips]
     *     summary: Delete Trip
     *     description: Deletes a specific trip and all its associated data.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *     responses:
     *       204:
     *         description: Trip deleted successfully. No content.
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.delete(
      '/:tripId',
      this.tripController.deleteTrip.bind(this.tripController),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
} 