import express, { Application } from 'express';
import helmet from 'helmet';

import { globalErrorHandler } from './utils/global-error';
import { DestinationRoutes } from './routes/destinations/destinations.routes';
import { HealthRoutes } from './routes/health/health.routes';
import { CombinedTripRoutes } from './routes/trips';
import { setupSwagger } from './swagger';

export class App {
  private app: Application;

  constructor(
    private readonly destinationRoutes: DestinationRoutes,
    private readonly healthRoutes: HealthRoutes,
    private readonly combinedTripRoutes: CombinedTripRoutes,
  ) {
    this.app = express();
    this._registerMiddlewares();
    this._registerRoutes();
    this._registerErrorHandlers();
  }

  private _registerCors() {
    this.app.use((req, res, next) => {
      res.header('Access-Control-Allow-Origin', '*');
      res.header(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, DELETE, OPTIONS',
      );
      res.header(
        'Access-Control-Allow-Headers',
        'Origin, X-Requested-With, Content-Type, Accept, Authorization',
      );

      if (req.method === 'OPTIONS') {
        res.sendStatus(200);
      } else {
        next();
      }
    });
  }

  private _registerMiddlewares() {
    this.app.use(helmet());
    this.app.use(express.json());
    this._registerCors();

    this.app.use((req, _res, next) => {
      console.info(`New request to ${req.path}`);
      next();
    });
  }

  private _registerRoutes(): void {
    // Mount routes
    this.app.use('/api/health', this.healthRoutes.getRouter());
    this.app.use('/api/destinations', this.destinationRoutes.getRouter());
    this.app.use('/api/trips', this.combinedTripRoutes.getRouter());

    // Setup Swagger documentation
    setupSwagger(this.app);
  }

  private _registerErrorHandlers() {
    this.app.use(globalErrorHandler);
  }

  public listen(port: number, callback: () => void) {
    return this.app.listen(port, callback);
  }
}
