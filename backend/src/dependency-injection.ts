import { App } from './app';
import { ENV } from './config/env.config';
import { DestinationController } from './controller/destination.controller';
import { HealthController } from './controller/health.controller';
import { TripController } from './controller/trip.controller';
import { Database, db } from './database';
import { DestinationRepository } from './database/repository/destination.repository';
import { TripRepository } from './database/repository/trip.repository';
import { Routes } from './routes/routes';
import { Server } from './server';
import { IdParamMiddleware } from './middleware/id-param.middleware'; // Added import

export const DI = {} as {
  app: App;
  db: Database;
  server: Server;
  routes: Routes;
  repositories: {
    destination: DestinationRepository;
    trip: TripRepository;
  };
  controllers: {
    destination: DestinationController;
    trip: TripController;
    health: HealthController;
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
  };

  // Initialize controllers
  DI.controllers = {
    destination: new DestinationController(DI.repositories.destination),
    trip: new TripController(DI.repositories.trip, DI.repositories.destination),
    health: new HealthController(),
  };

  // Initialize middlewares
  DI.middlewares = {
    idParamMiddleware: new IdParamMiddleware(DI.repositories.destination, DI.repositories.trip),
  };

  // Initialize routes
  DI.routes = new Routes(
    DI.controllers.health,
    DI.controllers.destination,
    DI.controllers.trip,
    DI.middlewares.idParamMiddleware,
  );

  // Initialize app
  DI.app = new App(DI.routes);
  DI.server = new Server(DI.app, ENV);
}