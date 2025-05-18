import { Router } from 'express';
import { TripsRoutes } from './trips.routes';
import { TripDestinationRoutes } from './trip-destination.routes';
import { TripParticipantRoutes } from './trip-participant.routes';
import { TripExpenseRoutes } from './trip-expense.routes';
import { TripController } from '../../controller/trip.controller';
import { IdParamMiddleware } from '../../middleware/id-param.middleware';
import { ExpenseController } from '../../controller/expense.controller';

export class CombinedTripRoutes {
  private router: Router;

  constructor(
    private readonly tripController: TripController,
    private readonly expenseController: ExpenseController,
    private readonly idParamMiddleware: IdParamMiddleware,
  ) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // Initialize all trip-related routes
    const tripsRoutes = new TripsRoutes(this.tripController);
    const tripDestinationRoutes = new TripDestinationRoutes(
      this.tripController,
    );
    const tripParticipantRoutes = new TripParticipantRoutes(
      this.tripController,
    );
    const tripExpenseRoutes = new TripExpenseRoutes(this.expenseController);

    // Mount idParam-check middleware
    this.router.use('/:tripId', this.idParamMiddleware.checkTripId);
    this.router.use(
      '/:tripId/destinations/:destinationId',
      this.idParamMiddleware.checkDestinationInTrip,
    );
    this.router.use(
      '/:tripId/expenses/:expenseId',
      this.idParamMiddleware.checkExpenseId,
    );

    // Mount all routes
    this.router.use('/', tripsRoutes.getRouter());
    this.router.use('/:tripId/destinations', tripDestinationRoutes.getRouter());
    this.router.use('/:tripId/participants', tripParticipantRoutes.getRouter());
    this.router.use('/:tripId/expenses', tripExpenseRoutes.getRouter());
  }

  public getRouter(): Router {
    return this.router;
  }
}
