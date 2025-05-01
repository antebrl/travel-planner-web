import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Application } from 'express';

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
    './src/routes/health/*.ts',
    './src/routes/destinations/*.ts',
    './src/routes/trips/*.ts',
    './src/validation/body/*.ts',
    './src/validation/request-parameter.validation.ts',
    './src/validation/responses.validation.ts',
  ],
};

const specs = swaggerJsdoc(options);

export function setupSwagger(app: Application): void {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
} 