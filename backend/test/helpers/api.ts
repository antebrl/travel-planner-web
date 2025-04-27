import { Application } from 'express';
import request from 'supertest';
import { App } from '../../src/app';
import { Routes } from '../../src/routes/routes';
import { HealthController } from '../../src/controller/health.controller';
import { DestinationController } from '../../src/controller/destination.controller';
import { TripController } from '../../src/controller/trip.controller';
import { ExpenseController } from '../../src/controller/expense.controller';
import { IdParamMiddleware } from '../../src/middleware/id-param.middleware';
import { DestinationRepository } from '../../src/database/repository/destination.repository';
import { TripRepository } from '../../src/database/repository/trip.repository';
import { ExpenseRepository } from '../../src/database/repository/expense.repository';
import { WeatherRepository } from '../../src/database/repository/weather.repository';
import { TestDatabase } from './database';
import { ENV } from '../../src/config/env.config';

export class TestApi {
  private app!: Application;
  private testDatabase: TestDatabase;

  constructor() {
    this.testDatabase = new TestDatabase();
  }

  async setup() {
    await this.testDatabase.setup();

    // Create repositories
    const destinationRepository = new DestinationRepository(
      this.testDatabase.database,
    );
    const tripRepository = new TripRepository(this.testDatabase.database);
    const expenseRepository = new ExpenseRepository(this.testDatabase.database);
    const weatherRepository = new WeatherRepository(ENV.WEATHER_API_KEY);

    // Create controllers
    const healthController = new HealthController();
    const destinationController = new DestinationController(
      destinationRepository,
    );
    const tripController = new TripController(
      tripRepository,
      destinationRepository,
      weatherRepository,
    );
    const expenseController = new ExpenseController(
      expenseRepository,
      tripRepository,
    );

    // Create middlewares
    const idParamMiddleware = new IdParamMiddleware(
      destinationRepository,
      tripRepository,
      expenseRepository,
    );

    // Create routes
    const routes = new Routes(
      healthController,
      destinationController,
      tripController,
      expenseController,
      idParamMiddleware,
    );

    // Create app
    const app = new App(routes);

    // Get the Express application instance
    this.app = app['app']; // Access the private app property
  }

  async teardown() {
    await this.testDatabase.teardown();
  }

  // Helper methods for API requests
  get(url: string) {
    return request(this.app).get(url);
  }

  post(url: string, data?: any) {
    return request(this.app).post(url).send(data);
  }

  put(url: string, data?: any) {
    return request(this.app).put(url).send(data);
  }

  delete(url: string) {
    return request(this.app).delete(url);
  }

  // Helper methods for creating test data
  async createDestination(data: any) {
    const response = await this.post('/api/destinations', data);
    return response.body;
  }

  async createTrip(data: any) {
    const response = await this.post('/api/trips', data);
    return response.body;
  }

  async addDestinationToTrip(tripId: string, data: any) {
    const response = await this.post(`/api/trips/${tripId}/destinations`, data);
    return response.body;
  }

  async createExpense(tripId: string, data: any) {
    const response = await this.post(`/api/trips/${tripId}/expenses`, data);
    return response.body;
  }
}
