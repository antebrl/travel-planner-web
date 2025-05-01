import { Router } from 'express';
import { TripController } from '../../controller/trip.controller';

export class TripParticipantRoutes {
  private router: Router;

  constructor(
    private readonly tripController: TripController
  ) {
    this.router = Router({ mergeParams: true });
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    /**
     * @openapi
     * /trips/{tripId}/participants:
     *   post:
     *     tags: [Trip Participants]
     *     summary: Add Participant to Trip
     *     description: Adds a new participant to a specific trip.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *     requestBody:
     *       description: Participant details to add.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ParticipantCreate'
     *     responses:
     *       201:
     *         description: Participant added successfully. Returns the created participant with ID.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Participant'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.post(
      '/',
      this.tripController.addParticipant.bind(this.tripController),
    );

    /**
     * @openapi
     * /trips/{tripId}/participants/{participantId}:
     *   delete:
     *     tags: [Trip Participants]
     *     summary: Remove Participant from Trip
     *     description: Removes a specific participant from a specific trip.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - $ref: '#/components/parameters/ParticipantId'
     *     responses:
     *       204:
     *         description: Participant removed successfully. No content.
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.delete(
      '/:participantId',
      this.tripController.removeParticipant.bind(this.tripController),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
} 