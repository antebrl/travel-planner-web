import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Application } from 'express';
import path from 'path';

export const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Travel App API',
      version: '1.0.0',
      description: 'API documentation for the Travel App',
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Development server',
      },
    ],
    tags: [
      {
        name: 'Health',
        description: 'Health check endpoints',
      },
      {
        name: 'Destinations',
        description: 'Destination management endpoints',
      },
      {
        name: 'Trips',
        description: 'Trip management endpoints',
      },
      {
        name: 'Trip Destinations',
        description: 'Trip-destination relationship management endpoints',
      },
      {
        name: 'Trip Participants',
        description: 'Trip-participant relationship management endpoints',
      },
      {
        name: 'Trip Expenses',
        description: 'Trip expense management endpoints',
      },
    ],
  },
  apis: [
    // Dev (TypeScript)
    path.join(__dirname, 'routes/health/*.ts'),
    path.join(__dirname, 'routes/destinations/*.ts'),
    path.join(__dirname, 'routes/trips/*.ts'),
    path.join(__dirname, 'validation/body/*.ts'),
    path.join(__dirname, 'validation/request-parameter.validation.ts'),
    path.join(__dirname, 'validation/responses.validation.ts'),

    // Prod (JavaScript)
    path.join(__dirname, 'routes/health/*.js'),
    path.join(__dirname, 'routes/destinations/*.js'),
    path.join(__dirname, 'routes/trips/*.js'),
    path.join(__dirname, 'validation/body/*.js'),
    path.join(__dirname, 'validation/request-parameter.validation.js'),
    path.join(__dirname, 'validation/responses.validation.js'),
  ],
};

const specs = swaggerJsdoc(options);

export function setupSwagger(app: Application): void {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
}
