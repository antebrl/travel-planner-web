import { App } from './app';
import { ENV } from './config/env.config';
import { DestinationController } from './controller/destination.controller';
import { HealthController } from './controller/health.controller';
import { TripController } from './controller/trip.controller';
import { Database, db } from './database';
import { DestinationRepository } from './database/repository/destination.repository';
import { TripRepository } from './database/repository/trip.repository';
import { Server } from './server';
import { IdParamMiddleware } from './middleware/id-param.middleware';
import { ExpenseRepository } from './database/repository/expense.repository';
import { ExpenseController } from './controller/expense.controller';
import { WeatherRepository } from './database/repository/weather.repository';
import { DestinationRoutes } from './routes/destinations/destinations.routes';
import { HealthRoutes } from './routes/health/health.routes';
import { CombinedTripRoutes } from './routes/trips';

export const DI = {} as {
  app: App;
  db: Database;
  server: Server;
  routes: {
    destination: DestinationRoutes;
    health: HealthRoutes;
    trip: CombinedTripRoutes;
  };
  repositories: {
    destination: DestinationRepository;
    trip: TripRepository;
    expense: ExpenseRepository;
    weather: WeatherRepository; // Add WeatherRepository
  };
  controllers: {
    destination: DestinationController;
    trip: TripController;
    health: HealthController;
    expense: ExpenseController;
  };
  middlewares: {
    idParamMiddleware: IdParamMiddleware;
  };
};

export function initializeDependencyInjection() {
  // Initialize database
  DI.db = db;

  // Initialize repositories
  DI.repositories = {
    destination: new DestinationRepository(DI.db),
    trip: new TripRepository(DI.db),
    expense: new ExpenseRepository(DI.db),
    weather: new WeatherRepository(ENV.WEATHER_API_KEY),
  };

  // Initialize controllers
  DI.controllers = {
    destination: new DestinationController(DI.repositories.destination),
    trip: new TripController(
      DI.repositories.trip,
      DI.repositories.destination,
      DI.repositories.weather,
    ),
    health: new HealthController(),
    expense: new ExpenseController(
      DI.repositories.expense,
      DI.repositories.trip,
    ),
  };

  // Initialize middlewares
  DI.middlewares = {
    idParamMiddleware: new IdParamMiddleware(
      DI.repositories.destination,
      DI.repositories.trip,
      DI.repositories.expense,
    ),
  };

  // Initialize routes
  DI.routes = {
    destination: new DestinationRoutes(
      DI.controllers.destination,
      DI.middlewares.idParamMiddleware,
    ),
    health: new HealthRoutes(DI.controllers.health),
    trip: new CombinedTripRoutes(
      DI.controllers.trip,
      DI.controllers.expense,
      DI.middlewares.idParamMiddleware,
    ),
  };

  // Initialize app
  DI.app = new App(DI.routes.destination, DI.routes.health, DI.routes.trip);
  DI.server = new Server(DI.app, ENV);
}
