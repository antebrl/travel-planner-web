import { Router } from 'express';
import { DestinationController } from '../controller/destination.controller';
import { HealthController } from '../controller/health.controller';
import { TripController } from '../controller/trip.controller';
import { IdParamMiddleware } from '../middleware/id-param.middleware';

export class Routes {
  private router: Router;

  constructor(
    private readonly healthController: HealthController,
    private readonly destinationController: DestinationController,
    private readonly tripController: TripController,
    private readonly idParamMiddleware: IdParamMiddleware,
  ) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // Health routes
    this.router.get(
      '/health',
      this.healthController.getHealthStatus.bind(this.healthController),
    );

    // Destination routes
    this.router.get(
      '/destinations',
      this.destinationController.getDestinations.bind(this.destinationController),
    );
    this.router.post(
      '/destinations',
      this.destinationController.createDestination.bind(this.destinationController),
    );

    // Middleware to check trip ID
    this.router.use('/destinations/:id', this.idParamMiddleware.checkDestinationId);

    // Destination routes with ID
    this.router.get(
      '/destinations/:id',
      this.destinationController.getDestinationById.bind(this.destinationController),
    );
    this.router.put(
      '/destinations/:id',
      this.destinationController.updateDestination.bind(this.destinationController),
    );
    this.router.delete(
      '/destinations/:id',
      this.destinationController.deleteDestination.bind(this.destinationController),
    );

    // Trip routes
    this.router.get(
      '/trips',
      this.tripController.getTrips.bind(this.tripController),
    );
    this.router.post(
      '/trips',
      this.tripController.createTrip.bind(this.tripController),
    );

    // Middleware to check trip ID
    this.router.use('/trips/:id', this.idParamMiddleware.checkTripId);

    // Trip routes with ID
    this.router.get(
      '/trips/:id',
      this.tripController.getTripById.bind(this.tripController),
    );
    this.router.put(
      '/trips/:id',
      this.tripController.updateTrip.bind(this.tripController),
    );
    this.router.delete(
      '/trips/:id',
      this.tripController.deleteTrip.bind(this.tripController),
    );

    // Trip-Participant relationship routes
    this.router.post(
      '/trips/:id/participants',
      this.tripController.addParticipant.bind(this.tripController),
    );
    this.router.delete(
      '/trips/:id/participants/:participantId',
      this.tripController.removeParticipant.bind(this.tripController),
    );

    // Trip-Destination relationship routes
    this.router.post(
      '/trips/:id/destinations',
      this.tripController.addDestinationToTrip.bind(this.tripController),
    );
    this.router.delete(
      '/trips/:id/destinations/:destinationId',
      this.tripController.removeDestinationFromTrip.bind(this.tripController),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}