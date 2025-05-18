import { Router } from 'express';
import { DestinationController } from '../../controller/destination.controller';
import { IdParamMiddleware } from '../../middleware/id-param.middleware';

export class DestinationRoutes {
  private router: Router;

  constructor(
    private readonly destinationController: DestinationController,
    private readonly idParamMiddleware: IdParamMiddleware,
  ) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    /**
     * @openapi
     * /destinations:
     *   get:
     *     tags: [Destinations]
     *     summary: Get All Destinations
     *     description: Retrieves a list of all destinations, optionally filtered by name.
     *     parameters:
     *       - name: search
     *         in: query
     *         description: Optional. Filter destinations by name.
     *         required: false
     *         schema:
     *           type: string
     *       - name: withRelations
     *         in: query
     *         description: Optional. Include related data (trips). Defaults to true.
     *         required: false
     *         schema:
     *           type: boolean
     *           default: true
     *     responses:
     *       200:
     *         description: A list of destinations.
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Destination'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/',
      this.destinationController.getDestinations.bind(
        this.destinationController,
      ),
    );

    /**
     * @openapi
     * /destinations:
     *   post:
     *     tags: [Destinations]
     *     summary: Create Destination
     *     description: Creates a new travel destination.
     *     requestBody:
     *       description: Destination object to be created.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/DestinationCreate'
     *     responses:
     *       201:
     *         description: Destination created successfully.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Destination'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.post(
      '/',
      this.destinationController.createDestination.bind(
        this.destinationController,
      ),
    );

    // Middleware to check destination ID
    this.router.use(
      '/:destinationId',
      this.idParamMiddleware.checkDestinationId,
    );

    /**
     * @openapi
     * /destinations/{destinationId}:
     *   get:
     *     tags: [Destinations]
     *     summary: Get Destination by ID
     *     description: Retrieves a specific destination by its unique identifier.
     *     parameters:
     *       - $ref: '#/components/parameters/DestinationId'
     *       - name: withRelations
     *         in: query
     *         description: Optional. Include related data (trips). Defaults to true.
     *         required: false
     *         schema:
     *           type: boolean
     *           default: true
     *     responses:
     *       200:
     *         description: Specific destination details.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Destination'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/:destinationId',
      this.destinationController.getDestinationById.bind(
        this.destinationController,
      ),
    );

    /**
     * @openapi
     * /destinations/{destinationId}:
     *   put:
     *     tags: [Destinations]
     *     summary: Update Destination
     *     description: Updates an existing destination. Allows partial updates.
     *     parameters:
     *       - $ref: '#/components/parameters/DestinationId'
     *     requestBody:
     *       description: Destination properties to update. All fields are optional.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/DestinationUpdate'
     *     responses:
     *       200:
     *         description: Destination updated successfully.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Destination'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.put(
      '/:destinationId',
      this.destinationController.updateDestination.bind(
        this.destinationController,
      ),
    );

    /**
     * @openapi
     * /destinations/{destinationId}:
     *   delete:
     *     tags: [Destinations]
     *     summary: Delete Destination
     *     description: Deletes a specific destination by its unique identifier.
     *     parameters:
     *       - $ref: '#/components/parameters/DestinationId'
     *     responses:
     *       204:
     *         description: Destination deleted successfully. No content.
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.delete(
      '/:destinationId',
      this.destinationController.deleteDestination.bind(
        this.destinationController,
      ),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}
