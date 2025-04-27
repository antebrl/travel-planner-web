import { Router } from 'express';
import { DestinationController } from '../controller/destination.controller';
import { HealthController } from '../controller/health.controller';
import { TripController } from '../controller/trip.controller';
import { IdParamMiddleware } from '../middleware/id-param.middleware';
import { ExpenseController } from '../controller/expense.controller';

export class Routes {
  private router: Router;

  constructor(
    private readonly healthController: HealthController,
    private readonly destinationController: DestinationController,
    private readonly tripController: TripController,
    private readonly expenseController: ExpenseController,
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
      this.destinationController.getDestinations.bind(
        this.destinationController,
      ),
    );
    this.router.post(
      '/destinations',
      this.destinationController.createDestination.bind(
        this.destinationController,
      ),
    );

    // Middleware to check destination ID
    this.router.use(
      '/destinations/:destinationId',
      this.idParamMiddleware.checkDestinationId,
    );
    this.router.get(
      '/destinations/:destinationId',
      this.destinationController.getDestinationById.bind(
        this.destinationController,
      ),
    );
    this.router.put(
      '/destinations/:destinationId',
      this.destinationController.updateDestination.bind(
        this.destinationController,
      ),
    );
    this.router.delete(
      '/destinations/:destinationId',
      this.destinationController.deleteDestination.bind(
        this.destinationController,
      ),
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

    // Middleware to check trip ID for all subsequent trip-related routes
    this.router.use('/trips/:tripId', this.idParamMiddleware.checkTripId);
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

    // Trip-Destination relationship routes
    this.router.post(
      '/trips/:tripId/destinations',
      this.tripController.addDestinationToTrip.bind(this.tripController),
    );
    // Middleware to check destination ID within a trip context
    this.router.use(
      '/trips/:tripId/destinations/:destinationId',
      this.idParamMiddleware.checkDestinationId,
    );
    this.router.get(
      '/trips/:tripId/destinations/:destinationId',
      this.tripController.getDestinationInTripById.bind(this.tripController),
    );
    this.router.put(
      '/trips/:tripId/destinations/:destinationId',
      this.tripController.updateDestinationInTrip.bind(this.tripController),
    );
    this.router.delete(
      '/trips/:tripId/destinations/:destinationId',
      this.tripController.removeDestinationFromTrip.bind(this.tripController),
    );
    this.router.get(
      '/trips/:tripId/destinations/:destinationId/weather',
      this.tripController.getWeatherForDestinationInTrip.bind(
        this.tripController,
      ),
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

    // Expense routes
    this.router.get(
      '/trips/:tripId/expenses',
      this.expenseController.getExpenses.bind(this.expenseController),
    );
    this.router.post(
      '/trips/:tripId/expenses',
      this.expenseController.createExpense.bind(this.expenseController),
    );

    // Middleware to check expense ID
    this.router.use(
      '/trips/:tripId/expenses/:expenseId',
      this.idParamMiddleware.checkExpenseId,
    );
    this.router.get(
      '/trips/:tripId/expenses/:expenseId',
      this.expenseController.getExpenseById.bind(this.expenseController),
    );
    this.router.put(
      '/trips/:tripId/expenses/:expenseId',
      this.expenseController.updateExpense.bind(this.expenseController),
    );
    this.router.delete(
      '/trips/:tripId/expenses/:expenseId',
      this.expenseController.deleteExpense.bind(this.expenseController),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}
