import { Router } from 'express';
import { HealthController } from '../../controller/health.controller';

export class HealthRoutes {
  private router: Router;

  constructor(private readonly healthController: HealthController) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    /**
     * @openapi
     * /health:
     *   get:
     *     tags: [Health]
     *     summary: Get Health Status
     *     description: Returns the current server date and time.
     *     responses:
     *       200:
     *         description: Successful operation
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 serverTime:
     *                   type: string
     *                   format: date-time
     *                   description: The current date and time on the server.
     *                   example: '2025-05-01T16:01:54.123Z'
     */
    this.router.get(
      '/',
      this.healthController.getHealthStatus.bind(this.healthController),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}
