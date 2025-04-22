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
    this.router.use('/destinations/:destinationId', this.idParamMiddleware.checkDestinationId);

    // Destination routes with ID
    this.router.get(
      '/destinations/:destinationId',
      this.destinationController.getDestinationById.bind(this.destinationController),
    );
    this.router.put(
      '/destinations/:destinationId',
      this.destinationController.updateDestination.bind(this.destinationController),
    );
    this.router.delete(
      '/destinations/:destinationId',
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
    this.router.use('/trips/:tripId', this.idParamMiddleware.checkTripId);

    // Trip routes with ID
    this.router.get(
      '/trips/:tripId',
      this.tripController.getTripById.bind(this.tripController),
    );
    this.router.put(
      '/trips/:tripId',
      this.tripController.updateTrip.bind(this.tripController),
    );
    this.router.delete(
      '/trips/:tripId',
      this.tripController.deleteTrip.bind(this.tripController),
    );

    // Trip-Participant relationship routes
    this.router.post(
      '/trips/:tripId/participants',
      this.tripController.addParticipant.bind(this.tripController),
    );
    this.router.delete(
      '/trips/:tripId/participants/:participantId',
      this.tripController.removeParticipant.bind(this.tripController),
    );

    // Trip-Destination relationship routes
    this.router.post(
      '/trips/:tripId/destinations',
      this.tripController.addDestinationToTrip.bind(this.tripController),
    );

    this.router.use('/trips/:tripId/destinations/:destinationId', this.idParamMiddleware.checkDestinationId);
    this.router.put(
      '/trips/:tripId/destinations/:destinationId',
      this.tripController.updateDestinationInTrip.bind(this.tripController),
    );
    this.router.delete(
      '/trips/:tripId/destinations/:destinationId',
      this.tripController.removeDestinationFromTrip.bind(this.tripController),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}